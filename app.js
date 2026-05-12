//EJERCICIOS DE OBJETOS Y MÉTODOS DE ARRAY
/*
EJERCICIO 1 — MOSTRAR NOMBRES
Objetivo:

Mostrar los nombres de todos los alumnos usando forEach. */
let alumnos = [
  { nombre: "Lucas", nota: 8 },
  { nombre: "Sofía", nota: 9 },
  { nombre: "Martín", nota: 7 },
];

alumnos.forEach(function (alumno) {
  console.log(alumno.nombre);
});

/*EJERCICIO 2 — MOSTRAR NOTAS
Objetivo:
Recorrer el array y mostrar solamente las notas. */

alumnos.forEach(function (notas) {
  console.log(notas.nota);
});
/*
EJERCICIO 3 — AGREGAR UN ALUMNO
Objetivo:
Agregar un alumno usando push.
*/

alumnos.push({ nombre: "Bruno", nota: 10 });
console.log(alumnos);

/*
EJERCICIO 4 — ELIMINAR EL ÚLTIMO
Objetivo:
Eliminar el último alumno usando pop.
*/

alumnos.pop();

/*EJERCICIO 5 — FILTRAR APROBADOS
Objetivo:
Usar filter para guardar alumnos con nota mayor o igual a 8.*/

let aprobados = alumnos.filter(function (aprobado) {
  return aprobado.nota >= 8;
});
console.log(aprobados);

/*EJERCICIO 6 — BUSCAR UN ALUMNO
Objetivo:
Usar find para buscar a "Sofía".*/

let encontrado = alumnos.filter(function (filtro) {
  return filtro.nombre == "Sofía";
});
console.log(encontrado);

/*EJERCICIO 7 — SUMAR 1 PUNTO
Objetivo:
Usar map para sumar 1 punto a todas las notas.*/
let notaModificada = alumnos.map(function (notam) {
  return notam.nota + 1;
});
console.log(notaModificada);

/*EJERCICIO 8 — ENCONTRAR LA MEJOR NOTA
Objetivo:
Recorrer el array y mostrar el nombre del alumno con mayor nota.*/
let mejorAlumno = alumnos[0];
alumnos.forEach(function (alumno) {
  if (alumno.nota > mejorAlumno.nota) {
    mejorAlumno = alumno;
  }
});
console.log(mejorAlumno);

/*EJERCICIO 9 — MOSTRAR NOMBRE Y NOTA
Objetivo:
Usar forEach para mostrar: */

alumnos.forEach(function (alumnitos) {
  console.log(`alumno:${alumnitos.nombre} nota ${alumnitos.nota}`);
});
/*EJERCICIO 10 — FILTRAR DESAPROBADOS
Objetivo:
Guardar alumnos con nota menor a 7. */
let desaprobados = alumnos.filter(function (desaprobado) {
  return desaprobado.nota < 8;
});
console.log(desaprobados);

// Agregamos "document." al principio
let tituloModificado = document.getElementById("titulo");
let botonModificar = document.getElementById("boton");

botonModificar.addEventListener("click", function () {
  tituloModificado.innerText = "Titulo ModificadoS";
});

let parrafos = document.querySelectorAll("p");
let botonColor = document.getElementById("btn");

botonColor.addEventListener("click", function () {
  parrafos.forEach(function (text) {
    // recorre el p html
    text.style.color = "white";
  });
});
/*
Enunciado: Escribe una función filtrarAprobados que reciba un array de objetos, 
donde cada objeto representa un estudiante con propiedades nombre y nota. La función debe devolver un nuevo array con los estudiantes
 cuya nota sea mayor o igual a 6.
Solución esperada:
Usar filter o un bucle para seleccionar estudiantes con nota >= 6.
Devolver un nuevo array sin modificar el original.

*/

let alumno = [
  { nombre: "Sofia", nota: 5 },
  { nombre: "Bruno", nota: 9 },
  { nombre: "Lucas", nota: 7 },
];

let filtro = alumno.filter(function (mejorNota) {
  return mejorNota.nota >= 6;
});
console.log(filtro);

/*
Ejercicio 2: Actualizar Propiedades
Enunciado: Escribe una función aumentarPrecios que reciba un array de objetos 
(productos con nombre y precio)
 y un porcentaje (número). La función debe devolver un nuevo array con los 
 precios aumentados según el porcentaje dado.
Solución esperada:
Usar map o un bucle para crear un nuevo array.
Calcular el nuevo precio: precio * (1 + porcentaje/10
 */

let productos = [
  { nombre: "Teclado", precio: 10000 },
  { nombre: "mause", precio: 8000 },
  { nombre: "monitor", precio: 100000 },
  { nombre: "Escritorio", precio: 30000 },
];

let porcentaje = productos.map(function (precioModificado) {
  return precioModificado.precio * (1 + 20 / 100);
});
console.log(porcentaje);

/*Ejercicio 3: Búsqueda por Propiedad
Enunciado: Escribe una función buscarPorNombre que reciba un array de objetos 
(personas con nombre y edad) y un nombre. La función debe devolver el primer objeto
 que coincida con el nombre dado o null si no existe.
Solución esperada:
Usar un bucle o find para buscar el objeto.
Comparar el nombre y devolver el objeto o null.
Ejercicios de Manipulación del DOM
 */

let personas = [
  { nombre: "Bruno", edad: 21 },
  { nombre: "Martin", edad: 29 },
  { nombre: "Joel", edad: 22 },
  { nombre: "Bruno", edad: 24 },
];

let filtroNombre = personas.find(function(persona)
{
return persona.nombre == "Bruno"
});
console.log(filtroNombre);
/*
nunciado: Escribe una función cambiarFondo que cambie el color de fondo de un elemento <div> con id "miDiv"
 a un color pasado como parámetro (por ejemplo, "red", "blue")
 */
let cambiarFondo = document.querySelector("body")
let botonFondo = document.getElementById("fondo")

  botonFondo.addEventListener("click", function()
  {
     cambiarFondo.style.backgroundColor = "black"
  })

/* 
Ejercicio 2: Eliminar Elementos
Enunciado: Escribe una función eliminarPrimerItem que elimine el primer elemento
 <li> de una lista <ul> con id "miLista". Si la lista está vacía, no debe hacer nada.

*/
  let modificarLista = document.getElementById("primerLista");
  let borrar = document.getElementById("delete");
  borrar.addEventListener("click", function()
  {
    modificarLista.remove();
  });

  /* 
  Ejercicio 3: Cambiar Texto de Elemento
Enunciado: Escribe una función cambiarTexto que reciba un texto como parámetro
 y lo establezca como contenido de un elemento <p> con id "miParrafo". 
 Si el texto recibido está vacío, el contenido del párrafo debe establecerse como "Texto por defecto".
*/

function cambiarTexto(nuevoTexto)
{
  let textoModificado = document.getElementById("miParrafo");
  if (nuevoTexto == "")
    {
      textoModificado.innerText = "texto por defecto";
    }else
    {
     textoModificado.innerText = nuevoTexto;
    }
};

