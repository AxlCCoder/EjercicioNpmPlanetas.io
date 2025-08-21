const planetas = require('./planetas');

// Recorrer el array de planetas y mostrar sus detalles
planetas.forEach(planeta  => {
    console.log(`¡Planeta ${planeta.nombre} descubierto!`);
    console.log(`Descripcion: ${planeta.descripcion}`);
    console.log(`Descubierto en: ${planeta.descubiertoEn}`)
    console.log('-------------------------');
});


