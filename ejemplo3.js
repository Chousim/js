const libro1 = {
    titulo: 'JS for dummies',
    autor: 'J. Scott',
    precio: 250
}

const alumno = {
    nombre: {
        nombres: 'Juan Alonso',
        apellidos: 'Fernando Perez'  
    },
    calificaciones: [10, 7, 5.5, 8, 1],
    carrera: 'ISC'
}

console.log(libro1);
console.log(alumno);
console.log('titulo', libro1.titulo);
console.log('precio=', libro1['precio']);