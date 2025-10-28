//las banderas se meterían en un array de objetos, cada objeto tiene el nombre del país y la URL de la imagen de la bandera

//VENTAJAS: no necesitas el display none en el CSS del form, porque no está en el HTML, lo estamos creando con JS,

//Zona de creación de elementos en HTML mediante JS
//******************************************
//DOM - Document Object Model
//******************************************
//explicacion de tipos de elementos dentro del DOM
//Nodo: es cualquier elemento dentro del DOM, puede ser un elemento HTML, un texto, un atributo, etc.
//Elemento: es un tipo de nodo que representa una etiqueta HTML, como <div>, <form>, <input>, etc.
//Atributo: todo lo que va dentro de la etiqueta es una propiedad de un elemento HTML, como id, class, type, name, etc.
//contenido de texto: es el texto que va dentro de un elemento HTML, como el texto entre <h1> y </h1>

//Crear un <form> conectado a body
//******************************************
const form = document.createElement('form') // cuando creamos un elemento de form, form es un objeto
//agregar el form al body
document.body.appendChild(form)
//crear una clase para el form
form.classList.add("formulario")
//crear un id para el form
//form.id = "refranForm"

//crear el h1 con la frase "Refranero Español"
//****************************************** 
const h1 = document.createElement('h1') //lo que va entre () tiene que ser el nombre exacto de la etiqueta HTML
h1.textContent = "Refranero Español".toUpperCase()
//agregar el h1 al formulario
form.appendChild(h1)
//crear una clase para el h1
h1.classList.add("formulario__titulo")

//crear el span para poner v1.0
//******************************************
//const spanVersion = document.createElement('span')
//spanVersion.textContent = "v1.0"
//form.appendChild(spanVersion) //hijo del form
//spanVersion.classList.add("formulario__version")


//crear un input numero con titulo "CANTIDAD" label>input number, aqui no necesitamos un id para el form, pues estamos generando todos los elementos con JS, solo se ponen id cuando los elementos estan en HTML
//******************************************
const labelNumeroRefran = document.createElement('label')
labelNumeroRefran.textContent = "Cantidad ".toUpperCase() //un método dentro de texto
labelNumeroRefran.classList.add("formulario__label")
form.appendChild(labelNumeroRefran) //hijo del form

const inputNumeroRefran = document.createElement('input')
inputNumeroRefran.type = "number"
inputNumeroRefran.name = "cantidad"
inputNumeroRefran.min = "1"
inputNumeroRefran.max = "10"
inputNumeroRefran.value = "1"
inputNumeroRefran.classList.add("formulario__input")
form.appendChild(inputNumeroRefran) //hijo del form

//crear un submit con el texto "SOLICITAR"
//******************************************
const botonSubmit = document.createElement('button') 
botonSubmit.type = "submit"
botonSubmit.textContent = "SOLICITAR"
botonSubmit.classList.add("formulario__boton")
form.appendChild(botonSubmit) //hijo del form

//hacer un textarea donde se mostrarán los refranes, un input especial para escribir párrafos en un formulario, en este caso nos viene bien su estructura.
//******************************************
const textareaRefranes = document.createElement('textarea') //le puedes dar como tamaño altura, la canridad de rows que puede tener
textareaRefranes.name = "refranes"
//textareaRefranes.rows = "10" - nos lo podemos cargar, porque hemos puesto el CSS para darle tamaño, field-sizing: content;
textareaRefranes.readOnly = true //para que no se pueda escribir en él
textareaRefranes.classList.add("formulario__textarea")
form.appendChild(textareaRefranes) //hijo del form

//hacer un boton copiar
//******************************************
const botonCopiar = document.createElement('button')
botonCopiar.type = "button"
botonCopiar.textContent = "COPIAR"
botonCopiar.classList.add("formulario__boton-copiar")
form.appendChild(botonCopiar) //hijo del form

//Puedes ir a CSS y darle estilo a los elementos creados con JS usando las clases que les hemos puesto arriba.


//LOGICA PARA OBTENER REFRANES Zona de funcionalidad
//******************************************

const refranes = [
    "A quien madruga, Dios le ayuda.",
    "No hay mal que por bien no venga.",
    "Más vale pájaro en mano que ciento volando.",
    "Dime con quién andas y te diré quién eres.",
    "En boca cerrada no entran moscas.",
    "A lo hecho, pecho.",
    "Al mal tiempo, buena cara.",
    "Aunque la mona se vista de seda, mona se queda.",
    "Quien mucho abarca, poco aprieta.",
    "Más sabe el diablo por viejo que por diablo.",
    "No dejes para mañana lo que puedas hacer hoy.",
    "A caballo regalado no le mires el diente.",
    "Cría cuervos y te sacarán los ojos.",
    "Camarón que se duerme se lo lleva la corriente.",
    "Donde manda capitán, no manda marinero.",
    "El que la sigue, la consigue.",
    "Más vale tarde que nunca.",
    "En casa del herrero, cuchillo de palo.",
    "No hay peor ciego que el que no quiere ver.",
    "Cuando el río suena, agua lleva."
    ]

    //Crea 10 frases aleatorias del refranero español, en nodos <p> y las agrega al body del documento HTML. PERO no debe de ser un array, si no que debe ser el resultado un Set porque los sets no permititirán refranes repetidos:

//addEventListener para el submit del form, listado de atributos 

form.addEventListener('submit', function(event) { //TF nos pasa una lista de atributos del evento
  event.preventDefault() //para que no se recargue la página al enviar el formulario, no va a ir a ningun lado, prevenir el envío de un form

    //obtener el valor de número de refranes a solicitar
    //const cantidadRefranes = parseInt(inputNumeroRefran.value) //el valor del input es un string, lo convertimos a número con parseInt, PERO HTML5 ya tiene un input de tipo número, así que JS ya lo interpreta como número, no haría falta el parseInt

    const cantidadRefranes = inputNumeroRefran.value

    //Validar el número solicitado
    //isNaN = is Not a Number, sirve para comprobar si el valor no es un número
    //if (isNaN(cantidadRefranes)) {
        // alert("Por favor, introduce un número válido.")
        // return
        //}
        //PERO ESTO DE ARRIBA NO HARÍA FALTA SI USAMOS INPUT TYPE NUMBER
        
        //Crear un Set para almacenar refranes únicos
        const refranesSeleccionados = new Set()

        //Necesito un bublve paera que en radom coja refranes del 0 al 20 dentro del array de refranes. Este do while da un set lleno de refranes que no se repiten entre ellos:
        do {
            //Seleccionar un refrán aleatorio
            const indiceAleatorio = Math.floor(Math.random() * refranes.length)
            refranesSeleccionados.add(refranes[indiceAleatorio]) //agregar el refrán al Set
        } while (refranesSeleccionados.size < cantidadRefranes)

    //Mostrar los refranes en el textarea, lo tienes que cambiar a array para poder unirlos con join, el /n es un salto de línea, el array es más viejo y tiene más propiedades que el set
    textareaRefranes.value = Array.from(refranesSeleccionados).join('\n')

})


//Lógica para copiar refranes al portapapeles
//******************************************
//Hay métodos que no los tiene document, sino navigator (TODO), como el clipboard (portapapeles).

botonCopiar.addEventListener('click', function() { //si te hacen click en el botón copiar
    textareaRefranes.select() //seleciona todo el texto del textarea, es solo un efecto visual, no lo copia aún, lo que copia no es el select, es el value de abajo.

    //Copiar el texto al portapapeles, se copia con navigator (es el que tiene la memoria para meter un controlador como el clipboard; es una propiedad del navegador), no con document
    navigator.clipboard.writeText(textareaRefranes.value)

})

//window puede escuchar un load.
//Siempre tener un refran cunando se carga la pagina por primera vez, 1 refran aleatorio.
//******************************************
window.addEventListener('load', function() { //si se hace un load de window (ventana del navegador), se activa la funcion
    const indiceAleatorio = Math.floor(Math.random() * refranes.length)
    textareaRefranes.value = refranes[indiceAleatorio]
})
