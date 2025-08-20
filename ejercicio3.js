//Dada una cadena, elimina las letras que estén repetidas de forma consecutiva, dejando solo una.

// Elimina letras repetidas consecutivas en una cadena
function eliminarRepetidas(texto) {
    let resultado = '';

    for (let i = 0; i < texto.length; i++) {
        // Solo agregamos el carácter si es diferente al anterior
        if (i === 0 || texto[i] !== texto[i - 1]) {
            resultado += texto[i];
        }
    }

    return resultado;
}

// Pruebas
const ejemplo1 = eliminarRepetidas('holaaa mundoo!!!');
console.log(ejemplo1); // "hola mundo!"

const ejemplo2 = eliminarRepetidas('aaabbccccddeee');
console.log(ejemplo2); // "abcde"

const ejemplo3 = eliminarRepetidas('programacióoon');
console.log(ejemplo3); // "programación"
