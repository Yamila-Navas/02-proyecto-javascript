class Comanda {
    constructor(cliente, pedido, precio, prioritaria) {
        this.cliente = cliente;
        this.pedido = pedido;
        this.precio = precio;
        this.prioritaria = prioritaria;
    }
}


const listaComandas = [{
    cliente: "Juan",
    pedido: "Torta de chocolate",
    precio: 15000,
    prioritaria: true
},
{
    cliente: "Maria",
    pedido: "Cheesecake",
    precio: 20000,
    prioritaria: true
},
{
    cliente: "Pedro",
    pedido: "Lemon pie",
    precio: 18000,
    prioritaria: false  
}]

/// agrega y muestra la que que agrego
function agregarComanda(comanda) {
    if (comanda.prioritaria) {
        listaComandas.unshift(comanda)
        console.log('Se agrego la siguiente comanda prioritaria:')
        console.table(comanda)
    } else {
        listaComandas.push(comanda)
        console.log('Se agrego la siguiente comanda:')
        console.table(comanda)
    }  
}

/// borra y muestra lo que que borro
function cancelarUltimaComanda() {
    if (listaComandas.length === 0) {
        console.log('No hay comandas pendientes')
        return
    }
    const comandaCancelada = listaComandas.pop()
    console.log('Se cancelo la siguiente comanda:')
    console.table(comandaCancelada)
}


/// busca y muestra lo que encontro
function buscarComandas(palabraClave) {
    const resultado = listaComandas.filter(comanda => comanda.pedido.toUpperCase().includes(palabraClave.toUpperCase()))

    if (resultado.length > 0) {
        console.log('Resultado de la busqueda:')
        console.table(resultado)
    } else {
        console.log('No se encontraron resultados')
    }
}


/// muestra todas las comandas
function mostrarComandas() {
    console.log('Comandas pendientes:')
    console.table(listaComandas)
}


/// crear nueva comanda
function crearNuevaComanda(prioritario) {
    let cliente = prompt('Nombre del cliente')
    let pedido = prompt('Ingresa el pedido')
    let precio = parseFloat(prompt('Ingresa el precio'))

    const nuevoPedido = new Comanda (cliente, pedido, precio, prioritario)
    agregarComanda(nuevoPedido)
} 


// aplica descuento a todas las comandas
function aplicarDescuentoGeneral() {
    const comandasDescuento = listaComandas.map(comanda => {
        return {
            ...comanda,
            precio: comanda.precio * 0.8
        }
    })

    console.log('Comandas con descuento del 20%:')
    console.table(comandasDescuento)
}


/// muestra la ganancia total de todas las comandas
function gananciaTotalComandas() {
    const total = listaComandas.reduce((acumulador, comanda) => acumulador + comanda.precio, 0)
    return console.log(`La ganancia total es: ${total}`)
}



let entrada = true
while (entrada) {
    let opt = Number(prompt(`
        Selecciona una opcion del 1 al 5: \n\n
        1 - registrar un pedido \n
        2 - registrar un pedido con prioridad \n
        3 - buscar un pedido \n
        4 - cancelar el ultimo pedido \n
        5 - mostrar todos los pedidos pendientes \n
        6 - aplicar descuento del 20% a todos los pedidos \n
        7 - mostrar la ganancia total \n
        8 - salir del programa
        `))

    switch (opt) {
        case 1:
            crearNuevaComanda(false) 
            break
        case 2:
            crearNuevaComanda(true) 
            break
        case 3:
            let palabraClave = prompt('Ingresa el pedido que estas buscando')
            if (palabraClave !== null && palabraClave !== '') {
                buscarComandas(palabraClave)
            }
            break
        case 4:
            cancelarUltimaComanda()
            break
        case 5:
            mostrarComandas() 
            break
        case 6:
            aplicarDescuentoGeneral()
            break
        case 7:
            gananciaTotalComandas()
            break
        case 8:
            entrada = false
            break
        default:
            alert('Opcion incorrecta, ingresa un numero del 1 al 8')
            break
    }
}