// importar el modulo que acabamos de instalar
const axios = require('axios');

// definir una url de API
const API_URL = 'http://api.open-notify.org/astros.json'

// Crear una funcion para obtener datos de una API
const getAstronauts = async () => {
    try {
        console.log ('Buscando astronautas en el espacio...')

        const response = await axios.get(API_URL)
        const astronauts = response.data.people; // data me devuelve un objeto, y people es una propiedad de ese objeto
        const numberOfAstronauts = response.data.number; // number es otra propiedad del objeto

        console.log ('Exito al obtener los datos de la API');
        console.log ('Hay ' + numberOfAstronauts + ' astronautas en el espacio:');
        console.log ('Sus nombres son:')
        // imprimimos todos los nombres de los astronautas
        astronauts.forEach(astronaut => {
            console.log(`- ${astronaut.name} (Nave: ${astronaut.craft})`)

        })
    } catch (error) {
        console.error('Houston, tenemos un problema', error.message)
    }
}

// ejecutar la funcion
getAstronauts();