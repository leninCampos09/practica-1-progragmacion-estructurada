//Transforma una frase para que cada palabra comience con mayúscula

// Transforma una frase para que cada palabra comience con mayúscula
function capitalizarFrase(texto) {
    // Dividimos por espacios, capitalizamos la primera letra y unimos de nuevo
    return texto
        .split(' ')
        .map(palabra => 
            palabra.length > 0 
                ? palabra[0].toUpperCase() + palabra.slice(1).toLowerCase()
                : ''
        )
        .join(' ');
}

// Pruebas
const frase1 = capitalizarFrase('hola mundo desde javascript');
console.log(frase1); // "Hola Mundo Desde Javascript"

const frase2 = capitalizarFrase('programación estructurada en node');
console.log(frase2); // "Programación Estructurada En Node"

const frase3 = capitalizarFrase('  espacios   extras  ');
console.log(frase3); // "  Espacios   Extras  "
