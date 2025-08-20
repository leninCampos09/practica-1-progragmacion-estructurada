//Invierte el orden de las palabras en una oración. Las palabras en sí no se invierten, solo su orden.

// Invierte el orden de las palabras en una oración
function invertirOrdenPalabras(oracion) {
    return oracion
        .split(' ')       // separar por espacios
        .filter(p => p.length > 0) // opcional: eliminar espacios extras
        .reverse()        // invertir el orden
        .join(' ');       // unir de nuevo en una oración
}

// Pruebas
const ejemplo1 = invertirOrdenPalabras('hola mundo desde javascript');
console.log(ejemplo1); // "javascript desde mundo hola"

const ejemplo2 = invertirOrdenPalabras('programación estructurada en node');
console.log(ejemplo2); // "node en estructurada programación"

const ejemplo3 = invertirOrdenPalabras('  espacios   extras  ');
console.log(ejemplo3); // "extras espacios"
