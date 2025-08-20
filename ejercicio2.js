//Verifica si una palabra o frase es palíndroma (es una palabra, frase o secuencia que se lee igual de izquierda a derecha que de derecha a izquierda ) sin ignorar acentos ni signos, pero ignorando mayúsculas/minúsculas y espacios.

function esPalindromo(texto) {
    const limpio = texto
    .toLowerCase()
    .replace(/[\s]/g, '');

    const textoReverso = limpio.split('').reverse().join('');
    return limpio === textoReverso;
}

const palabra1 = esPalindromo('A man, a plan, a canal: Panama');
console.log(palabra1); // true

const palabra2 = esPalindromo('race a car');
console.log(palabra2); // false

// function esPalindromo(texto) {
//     const textoLimpio = texto.replace(/[^\w]/g, '').toLowerCase();
//     const textoReverso = textoLimpio.split('').reverse().join('');
//     return textoLimpio === textoReverso;
// }

// console.log(esPalindromo('A man, a plan, a canal: Panama')); // true
// console.log(esPalindromo('race a car')); // false

