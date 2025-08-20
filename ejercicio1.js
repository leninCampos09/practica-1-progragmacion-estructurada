//Dado un texto y una palabra, reemplaza todas las apariciones exactas de esa palabra por asteriscos (*) del mismo tamaño.



function ocultarPalabra(texto, palabra) {

    const partes = texto.split(' ');
    const resultado = partes.map( p =>  
    p === palabra ? '*'.repeat(palabra.length) : p 
   );
    return resultado.join(' ');

}

console.log(ocultarPalabra('hola mundo, este es un ejercicio de programacion', 'programacion'));

//hola mundo, este es un ejercicio de programacion
//ejercicio


//partes ['hola', 'mundo,', 'este', 'es', 'un', 'ejercicio', 'de', 'programacion']
