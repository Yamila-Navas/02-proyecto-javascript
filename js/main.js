// Simulador de alimento para mascotas

// bandera para finalizar el bucle
let entrada = true
let validarOpcion = true

// datos mascotas
let nombres = ''

// Cantidad aprox de alimento que una mascota consumiria al mes (en kilos)
const alimentoChico = 2
const alimentoMediano = 5
const alimentoGrande = 10

// calculos
let costoAlimentoKilo = 0
let cantidadMascotas = 0
let totalKilosAlimentoMensual = 0
let costoTotalAlimentoMensual = 0
let resumen


//funciones
function validarPrecioAlimento(precio) {
    while (isNaN(precio) || precio <= 0) {
        alert('El precio ingresado no es válido. Debe ser un número mayor a cero.');
        precio = parseFloat(prompt('Ingresa nuevamente el precio de 1 kg de alimento:'));
    }

    return precio;
}

const calcularCostoTotalAlimentoMensual = (cantidadKilos, costoPorKilo) => {
    return cantidadKilos * costoPorKilo;
};

function calcularResumenMensual(cantidadMascotas, nombres, totalKilosAlimentoMensual, costoAlimentoKilo) {
    const costoTotalAlimentoMensual = calcularCostoTotalAlimentoMensual(totalKilosAlimentoMensual, costoAlimentoKilo);
    return `
    REPORTE MENSUAL:\n
    Cantidad de mascotas: ${cantidadMascotas}\n
    Nombres: ${nombres}\n
    Alimento necesario por mes: ${totalKilosAlimentoMensual} kg\n
    Costo total del alimento: $${costoTotalAlimentoMensual}
`;
}


// programa
alert(
    '¡Bienvenido al Simulador de Alimentación para Mascotas! 🐾\n\n' +
    'Registra a tus mascotas y calcula cuánto alimento necesitas comprar por mes y cuál será el costo total.'
)

costoAlimentoKilo = parseFloat(prompt('¿Cuál es el precio de 1 kg de alimento para mascotas?'))
costoAlimentoKilo = validarPrecioAlimento(costoAlimentoKilo);

while(entrada){
    let nombre = prompt('Ingresa el nombre de tu mascota:')
    
    while(validarOpcion){
        let opt_tamanio = Number(prompt(
            'Selecciona el tamaño de tu mascota:\n\n' +
            '1 - Chico\n' +
            '2 - Mediano\n' +
            '3 - Grande'
        ))
        switch (opt_tamanio) {
            case 1:
                totalKilosAlimentoMensual += alimentoChico
                validarOpcion = false
                break
            case 2:
                totalKilosAlimentoMensual += alimentoMediano
                validarOpcion = false
                break
            case 3:
                totalKilosAlimentoMensual += alimentoGrande
                validarOpcion = false
                break
            default:
                alert('Opción incorrecta. Por favor, selecciona 1, 2 o 3 para indicar el tamaño de tu mascota.')
                break
        }
    }
    // validarOpcion
    validarOpcion = true
    
    // contadores
    cantidadMascotas += 1
    nombres += `${nombre} - `

    while(validarOpcion){
        let opt_salida = Number(prompt(
            '¿Qué deseas hacer?\n\n' +
            '1 - Registrar otra mascota\n' +
            '2 - Finalizar y ver el reporte'
        ))
        switch (opt_salida) {
            case 1 :
                validarOpcion = false
                break
            case 2 :
                validarOpcion = false
                entrada = false
                break
            default:
                alert('Opción incorrecta. Ingresa 1 para registrar otra mascota o 2 para finalizar y ver el reporte.')
                break
        }
    }

    // validarOpcion
    validarOpcion = true
}

// resultado
resumen = calcularResumenMensual(cantidadMascotas, nombres, totalKilosAlimentoMensual, costoAlimentoKilo)
alert(resumen)