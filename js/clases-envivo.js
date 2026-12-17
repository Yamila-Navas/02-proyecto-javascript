

// /// fizz buzz
// function esMultiplo(n) {
//     if (n % 3 == 0 && n % 5 == 0) {
//         return 'fizz buzz'
//     } else if (n % 5 == 0) {
//         return 'buzz'
//     } else if (n % 3 == 0) {
//         return 'fizz'
//     } else {
//         return n
//     }
// }
// function imprimir(num) {
//     for (let n = 0; n <= num; n++) {
//         console.log(esMultiplo(n));
//     }
// }


// /// es primo
// function esPrimo (num) {
//     if (num <= 2) {
//         return false
//     }

//     for (let n = 2 ; n < num ; n++) {
//         if (num % n == 0) {
//             return false
//         }
//     }

//     return true
// }

// function listarPrimos(max) {
//     for (let n = 2 ; n <= max ; n++) {
//         if (esPrimo(n)) {
//             console.log(n + ' - Es numero primo')
//         }
//     }
// }

// // listarPrimos(20)


// function mesesParaMeta (incial, aporte, meta) {
//     if (incial >= meta){
//         return 0
//     } else if (aporte == 0) {
//         return null
//     } else {
//         let meses = (meta - incial) / aporte
//         return meses
//     }
// }

// //console.log(mesesParaMeta(200, 100, 1000));


// // Temática: Veterinaria
// // Consigna: Armar un sistema simple para manejar la sala de espera. 
// // Arranquen un array vacío llamado sala, hagan lo sigueinte, en orden ymostrando el array después de cada paso:
// // 1. Llega Firulais, Michi y Rocky, en ese mismo orden
// // 2. Llega Toby con una urgencia y tiene que pasar primero que todos
// // 3. Creen una función atenderSiguiente que saque al primero de la fila y muestre "Atendiendo a {nombreDelAtendido}". Si la sala está vacía, tiene que mostrar "no hay pacientes en espera."
// // 4. Michi (Siendo el que está segundo), se va sin ser atendido. Por lo tanto, saquenlo y muestren quién se fue.
// // 5. Llega Luna, que tenia turno reservado y tiene que quedar en el segundo lugar
// // 6. El último de la fila se cansa de esperar y se va.
// // 7. Muestren cuántos quedan y quién es el próximo. Después llamen a atenderSiguiente hasta vaciar la sala, y una vez más para ver el mensaje de sala vacía.


// let sala = []

// function enEspera (pacientes) {
//     for (p of pacientes) {
//         sala.push(p)
//     }
// }

// function urgencia (paciente) {
//     sala.unshift(p)
// }

// function atenderSiguiente() {
//     if (sala.length <= 0) {
//         return console.log('no hay pacientes en espera.')
//     }
//     return console.log(`Atendiendo a ${sala.shift}`)
// }

// function  turnoReservado (paciente) {

// }

// function seVa () {
//     sala.pop()
// }


// // enEspera(["Firulais", "Michi" , "Rocky"])
// // urgencia('toby')
// // atenderSiguiente()
// // turnoReservado('luna')



// // Ejercicio 3:

 

// // Consigna: Un profesor les pasa las notas de un examen:

 

// // Este es el array: const notas = [7,4,9,6,10,3,8,5]

 

// // Necesito cinco cosas:

// // 1. Con un for clásico, mostrar un listado tipo: "Alumno 1: 7","Alumno 2:4"

// // 2. Con un for...of calcular el promedio del curso

// // 3. Con un forEach, contar cuántos aprobaron y cuántos desprobaron. Se aprueba con 6 o más.

// // 4. Encontrar la nota más alta y la más baja (recorriendo el array), sin usar Math.max ni Math.min

// // 5. Mostrar un informe final: "Promedio 6.50, aprobaron 5 de 8. Nota más alta: 10, Nota más baja: 3"

// //const notas = [7,4,9,6,10,3,8,5, 5]

// // for (i=1 ; i < notas.length ; i++) {
// //     console.log(`Alumno ${i}: ${notas[i]}`)
// // }

// let promedio = 0
// for (n of notas) {
//     promedio += n
// }
// promedio = promedio / notas.length


// let aprobados = 0
// let desaprobados = 0
// notas.forEach (function(nota, i){
//     if (nota >= 6) {
//         aprobados ++
//     } else {
//         desaprobados ++
//     }
// })

// let maxima = notas[0]
// let minima = notas[0]
// for (n of notas) {
//     if (n > maxima) {
//         maxima = n
//     }

//     if (n < minima){
//         minima = n
//     }
// }

// // console.log(
// //     `
// //     promedio general: ${promedio}\n
// //     aprobados: ${aprobados}\n
// //     desprobados: ${desaprobados}\n
// //     nota maxima: ${maxima}\n
// //     nota minima: ${minima}

// //     `
// // )

// const ordenados = [];
// const utilizados = [];
// let entrada = true;

// while (entrada) {

//     let minima = Infinity;
//     let indice = Infinity;
    
//     notas.forEach(function (nota, i) {
//         if (nota < minima && !utilizados.includes(i)) {
//             minima = nota;
//             indice = i
//         }
//     })

//     ordenados.push(minima);
//     utilizados.push(indice);

//     if (ordenados.length == notas.length) {
//         entrada = false;
//     }
// }

// // console.log(ordenados);
// // console.log(utilizados);




// /// --------------


// // Crear un objeto "libro" con las propiedades titulo, autor, páginas, disponible y géneros (al menos 2 géneros).

// // Mostrarlo por consola

// //Agregarle una propiedad que va a ser "editorial"

// // Cambiar el valor de disponible a "false"

// // Eliminar la propiedad de "páginas"

// // Guardar en una variable el texto "titulo" y usarlo para imprimir el titulo del libro con corchetes

// const libro = {
//     titulo : 'titulo de mi libro',
//     autor : 'autor',
//     paginas : [1,2,3,4],
//     disponible : true,
//     genero : 'genero'
// }

// libro.editorial = 'editorial'
// libro.disponible = false
// delete libro.paginas

// const clave ='titulo'

// // console.log(libro[clave]);
// // console.log(libro)

// // Crear un programa que solicite el nombre de un producto, el precio y la cantidad

// // crear una funcion que calcule el importe total de la compra

// // si la compra supera los 100.000, se aplica un descueto del 20%

// // si supera 50.000 apliquen un descuento del 10%

// // en caso contrario no se aplica descuento

// // mostrar el subtotal, el descuento y el importe final

// const producto = prompt('nombre producto: ')
// const precio = Number(prompt('precio producto: '))
// const cantidad = Number(prompt('cantidad producto: '))

// function importeTotal(precio, cantidad){
//     let total = precio * cantidad
//     if (total > 100000) {
//         return total - (total * 0.20)
//     } else if (total > 50000) {
//         return total - (total * 0.10)
//     } else {
//         return total
//     }
// }

// const totalImporte = importeTotal(precio, cantidad)
// ///console.log(totalImporte)


// //     solicitar al usuario el nombre de un estudiante y cinco calificaciones

// //     almacenar las calificaciones dentro de un array usando un ciclo for

// //     crear una funcion para recorrer el array y calcular el promedio

// //     si el promedio es mayor o igual a 7, el estudiante aprueba

// //     si es mayor o igual a 4, el estudiante tiene que recuperar

// //     en caso contrario, el estudiante desaprueba

// //     mostrar el promedio y la condicion final del estudiante

// function sacarPromedio(notas) {
//     const sumatoria = notas.reduce((acumulador, n) => acumulador + n, 0) 
//     return sumatoria / notas.length
// }

// const notas = []
// const estudiante = prompt('nombre: ')

// for (let i = 1 ; i <= 5 ; i++) {
//     const nota = prompt(`nota ${i} :`)
//     notas.push(nota)
// }


///------------------------------------------------------------------------------------>
// const productos= ["leche","pan","arroz","fideos","queso"]
// productos = productos.map(producto => console.log(producto))
// productos.forEach(producto => console.log(producto))

// const precios = [1500, 2000, 800, 500000]
// const preciosAumentados = precios.map(precio=>precio*1.20)

// const alumnos = [
//     {
//         nombre: 'yami',
//         nota: 10
//     },
//     {
//         nombre: 'lola',
//         nota: 8
//     },
//     {
//         nombre: 'momi',
//         nota: 5
//     },
//     {
//         nombre: 'luci',
//         nota: 4
//     },
// ]

// const alumnosAprobados = alumnos.filter(alumno => alumno.nota >= 6)
// console.log(alumnosAprobados)


// const productos = [
//     {
//         id: 112,
//         nombre: 'tablet',
//         precio: 150000
//     },
//     {
//         id: 223,
//         nombre: 'celular',
//         precio: 400000
//     },
//     {
//         id: 334,
//         nombre: 'camara',
//         precio: 250000
//     }
// ]

// const identificador = parseInt(prompt('Identificador: '))
// const productoBuscado = productos.find(producto => producto.id === identificador) ?? 'no existe el producto'
// console.table(productoBuscado)

// const Producto= function(nombre,precio,stock){

//     this.nombre=nombre

//     this.precio=precio

//     this.stock=stock    

// }

// let producto1= new Producto("lenovo",350000,20)

// let producto5= new Producto("lenovo flex",350000,20)

// let producto6= new Producto("lenovo pad",350000,20)

// let producto2= new Producto("samsung",350000,20)

// let producto3= new Producto("mac",350000,20)

// let producto4= new Producto("xiaomi",350000,20)

// let lista=[producto1,producto2,producto3,producto3,producto4,producto5,producto6]


// function mostrarProductos(productos){

//     let mensaje= ""

//     productos.forEach((producto)=>{

//         mensaje += `

//         Nombre: ${producto.nombre}

//         Precio: ${producto.precio}

//         Stock: ${producto.stock}

//         `

//     })

//     alert(mensaje)

// }

// //--------------------------------------------------

// function filtrarProductos(){

//     let input = prompt("ingresa el nombre del producto")

//     if(input=== null){

//         return

//     }

//     let palabraClave = input.trim().toUpperCase()

//     let resultado= lista.filter(  (producto)=>

//         producto.nombre.toUpperCase().includes(palabraClave))

//     if(resultado.length >0){

//         mostrarProductos(resultado)

//     }

// }

// function agregarProducto(){

// let nombre= prompt("ingrese el nombre del producto")

// if(nombre===null){

//     return

// }

// nombre = nombre.trim()

// let precio= parseFloat(prompt("ingresa el precio"))

// let stock= parseInt(prompt("ingresa la cantidad de stock"))

// if(nombre===""||  isNaN(precio)||isNaN(stock)|| stock<0){

//     alert("por favor, ingresa valores validos")

//     return

// }

// let existe= lista.some((producto)=>producto.nombre.toUpperCase()===nombre.toUpperCase())

// if(existe){

//     alert("el producto ya existe")

//     return   

// }

// let producto= new Producto(nombre,precio,stock)

// lista.push(producto)

// mostrarProductos(lista)

// }


/// --------------------------------------------------------
// const lista = ['lolo', 'lolo', 'momi']

// function eliminarRepetidos (lista) {
//     const listaValoresUnicos = []
    
//     for (valor of lista) {
//         if (listaValoresUnicos.includes(valor)){
//             listaValoresUnicos.push(valor)
//         }
//     }
//     return listaValoresUnicos
// }

// const productos = [
//     {
//         id : 1,
//         nombre: 'teclado'
//     },
//     {
//         id : 2,
//         nombre: 'compu'
//     },
//     {
//         id : 3,
//         nombre: 'teclado mecanico'
//     },
// ]


// function buscarProuctos(palabraClave){
//     return productos.filter(producto=>producto.nombre.toLowerCase().includes(palabraClave))
// }

// const lista = document.querySelector('#listaDeProductos')
// const resultado = document.querySelector('#resultado')
// const palabraClave = prompt('busca un producto...').trim().toLowerCase()
// const productosEncontrados =  buscarProuctos(palabraClave)

// if (productosEncontrados){
//     productosEncontrados.forEach((producto)=>{
//         const li = document.createElement('li')
//         li.textContent = producto.nombre

//         lista.appendChild(li)
//     })
//     resultado.textContent = `se encontraron: ${productosEncontrados.length} productos`
// }