const pedidos = ["Torta de chocolate", "Torta de frutilla", "Cheesecake", "Lemon pie", "Torta de vainilla"]
let entrada = true


function agregarPedido (pedido, prioritario) {
    if (pedido) {
        if (prioritario) {
        pedidos.unshift(pedido)
        } else {
            pedidos.push(pedido)
        }
    }
}

function cancelarUltimoPedido () {
    pedidoCancelado = pedidos.pop()
    return console.log(`El pedido cancelado es: ${pedidoCancelado}`)
}

function buscarPedido (pedidoBuscado) {
    if (pedidos.includes(pedidoBuscado)) {
        return console.log(`El pedido ${pedidoBuscado} se encuentra en la posición ${pedidos.indexOf(pedidoBuscado)}.`)
    } else {
        return console.log(`El pedido ${pedidoBuscado} no se encuentra registrado.`)
    }
}

function modificarPedido (pedido, modificacion) {
    if (pedidos.includes(pedido)) {
        pedidos.splice(pedidos.indexOf(pedido), 1 , modificacion)
        console.log(`${pedido} ya fue remplazado por ${modificacion}.`)
    } else {
        return console.log(`El pedido ${pedido} no se encuentra registrado.`)
    }
}


function mostrarPedidos () {
    for (p of pedidos) {
        console.log(`Pedido: ${p}`)
    }
}


while (entrada) {
    let opt = Number(prompt(`
        Selecciona una opcion del 1 al 5: \n\n
        1 - registrar un pedido \n
        2 - registrar un pedido con prioridad \n
        3 - buscar un pedido \n
        4 - modificar un pedido \n
        5 - cancelar el ultimo pedido \n
        6 - mostrar todos los pedidos pendientes \n
        7 - salir del programa
        `))

    switch (opt) {
        case 1:
            let pedido = prompt('Ingresa el pedido')
            agregarPedido (pedido, false)
            break
        case 2:
            let pedidoPrioritario = prompt('Ingresa el pedido con prioridad')
            agregarPedido (pedidoPrioritario, true)
            break
        case 3:
            let pedidoBuscado = prompt('Ingresa el pedido que estas buscando')
            buscarPedido(pedidoBuscado)
            break
        case 4:
            let pedidoParaModificar = prompt('Ingresa el pedido que quieres modificar')
            let modificacion = prompt('Ingresa la modificacion del pedido')
            modificarPedido(pedidoParaModificar, modificacion)
            break
        case 5:
            cancelarUltimoPedido()
            break
        case 6:
            mostrarPedidos() 
            break
        case 7:
            entrada = false
            break
        default:
            alert('Opcion incorrecta, ingresa un numero del 1 al 5')
            break
    }
}