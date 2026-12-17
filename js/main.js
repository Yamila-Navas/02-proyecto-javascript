class Comanda {
    constructor(id, cliente, pedido, precio, prioridad) {
        this.id = id
        this.cliente = cliente;
        this.pedido = pedido;
        this.precio = precio;
        this.prioridad = prioridad;
    }
}


let listaComandas = [{
    id: 1,
    cliente: "Juan",
    pedido: "Torta de chocolate",
    precio: 15000,
    prioridad: true
},
{
    id: 2,
    cliente: "Maria",
    pedido: "Cheesecake",
    precio: 20000,
    prioridad: true
},
{   
    id: 3,
    cliente: "Pedro",
    pedido: "Lemon pie",
    precio: 18000,
    prioridad: false  
}]


/// agrega y muestra la que que agrego
function agregarComanda(comanda) {
    if (comanda.prioridad) {
        listaComandas.unshift(comanda)
        console.log('Se agrego la siguiente comanda prioritaria:')
        console.table(comanda)
    } else {
        listaComandas.push(comanda)
        console.log('Se agrego la siguiente comanda:')
        console.table(comanda)
    }  
}

function obtenerNuevoId(listaComandas){
    const ultimaComanda = listaComandas[listaComandas.length - 1]
    const ultimoId = ultimaComanda.id
    return ultimoId + 1
}

// borra y muestra lo que que borro
function borrarComanda(idComanda) {
    if (!idComanda) {
        console.log('No hay comanda que borrar')
        return
    }
    const comandaBorrada = listaComandas.find(comanda=>comanda.id === idComanda)
    listaComandas = listaComandas.filter(comanda=>comanda.id !==idComanda)

    console.log('Se borro la siguiente comanda:')
    console.table(comandaBorrada)

    return listaComandas 
}


/// busca y muestra lo que encontro
function buscarComandas(palabraClave) {
    const resultado = listaComandas.filter(comanda => comanda.pedido.toUpperCase().includes(palabraClave.toUpperCase()))

    if (resultado.length > 0) {
        console.log('Resultado de la busqueda:')
        console.table(resultado)
        return resultado
    } else {
        console.log('No se encontraron resultados')
        return
    }
}


/// funciones que validan los input del formulario
function validarCliente(cliente){
    return cliente && typeof cliente === 'string' && cliente !== ''
}

function validarPedido(pedido){
    return pedido && typeof pedido === 'string' && pedido !== ''
}

function convertirPrecio(precio){
    if (typeof precio === 'string' && precio !== ''){
        const precioCovertido = Number(precio)
        if (Number.isInteger(precioCovertido)){
            return precioCovertido
        }
    }
    return 'el precio tiene que ser un numero valido'
}

function validarPrecio(precio){
    precio = convertirPrecio(precio)
    return precio !== null && precio > 0
}

function validarPrioridad(prioridad){
    prioridad = Boolean(prioridad)
    return typeof prioridad === 'boolean'
}

/// HTML:
function renderizarListaComandasHTML(listaComandas){

    listaComandasHtml.innerHTML = '';
    resultadoListaHtml.textContent = '';

    if (!listaComandas || listaComandas.length === 0){
        resultadoListaHtml.textContent = `No se encontraron comandas.`
        return
    }

    listaComandas.forEach(comanda => {
        const li = document.createElement('li')
        const div = document.createElement('div')

        const cliente = document.createElement('p')
        const pedido = document.createElement('p')
        const precio = document.createElement('p')
        const prioridad = document.createElement('p')

        cliente.textContent = `Cliente: ${comanda.cliente}`
        pedido.textContent = `Pedido: ${comanda.pedido}`
        precio.textContent = `Precio: ${comanda.precio}`
        prioridad.textContent = `Prioridad: ${comanda.prioridad ? 'Es prioritaria' : 'No es prioritaria'}`

        const botonBorrar = document.createElement('button')
        botonBorrar.dataset.id = String(comanda.id)
        botonBorrar.classList.add('btn-borrar')
        botonBorrar.textContent = 'Borrar Comanda'

        div.append(cliente, pedido, precio, prioridad)
        li.append(div, botonBorrar)
        listaComandasHtml.appendChild(li)
        
    });

    resultadoListaHtml.textContent = `Se encontraron: ${listaComandas.length} comandas.`
}


/// ---------------------------------------------------
const buscadorHtml = document.getElementById('buscador')
const listaComandasHtml = document.getElementById('lista-comandas')
const resultadoListaHtml = document.getElementById('resultado-lista')
const formulario = document.querySelector('#formulario')
const resultadoFormulario = document.getElementById('resultado-formulario')


/// primero el buscador :) 
if (buscadorHtml && listaComandasHtml && resultadoListaHtml) {
    /// primero voy a rederizr la lista
    renderizarListaComandasHTML(listaComandas)

    buscadorHtml.addEventListener('input', (event)=>{
        const clave = buscadorHtml.value
        const listaEnconrada = buscarComandas(clave)
        renderizarListaComandasHTML(listaEnconrada)
    })
}

/// ahora voy por el formulario
if (formulario && resultadoFormulario){
    formulario.addEventListener('submit',(event)=>{
        event.preventDefault()

        const datos = new FormData(formulario)

        const cliente = datos.get('cliente')
        const pedido = datos.get('pedido')
        const precio = datos.get('precio')
        const prioridad = datos.get('prioridad')

        /// ahora voy a armar funciones para validarme aca cada uno
        if (
            !validarCliente(cliente.trim()) ||
            !validarPedido(pedido.trim()) ||
            !validarPrecio(precio.trim())
        ){
            resultadoFormulario.textContent = 'Los datos enviados no son validos: Intenta otra vez'
        }

        const nuevaComanda = {
            id : obtenerNuevoId(listaComandas), // por el momento esto esta fijo :p no es lo ideal
            cliente: cliente,
            pedido: pedido,
            precio: precio,
            prioridad: prioridad === 'on' ? true : false
        }

        agregarComanda(nuevaComanda)
        resultadoFormulario.textContent = `Se agrego con exito la comanda de: ${nuevaComanda.cliente}`
        renderizarListaComandasHTML(listaComandas)
        formulario.reset()
    })
}


if (listaComandasHtml && resultadoListaHtml){
    listaComandasHtml.addEventListener('click', (event)=>{
        const objetivo = event.target

        /// esta parte la estoy sacando del manual de typescript: concepto delegacion de eventos
        if (objetivo instanceof Element){
            const boton = objetivo.closest('button.btn-borrar')

            if (boton && listaComandasHtml.contains(boton)){
                console.log('paso por aca')
                
                const idTexto = boton.dataset.id
                const idNumero = Number(idTexto)

                if (Number.isInteger(idNumero)){
                    const nuevaLista = borrarComanda(idNumero)
                    renderizarListaComandasHTML(nuevaLista)
                    resultadoListaHtml.textContent = `Eliminamos a la comanda con el id ${idNumero}`
                }
            }
        }
    })
}