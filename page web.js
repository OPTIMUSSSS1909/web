//practica 1

alert("Bienvenido/a a la historia de España en el siglo XX");


//practica 2
document.write("Historia de España en el siglo XX<br>");

//practica 5

var nombre = prompt("¿Cómo te llamas?");

document.write("Bienvenido a la España en blanco y negro, " + nombre);

function success(position) {
    const { coords } = position;

    console.log('Latitud: ' + coords.latitude);
    console.log('Longitud: ' + coords.longitude);

    alert('Latitud: ' + coords.latitude +
          '\nLongitud: ' + coords.longitude);
}

function error(err) {
    console.error('Error al obtener la ubicación:', err.message);
}

navigator.geolocation.getCurrentPosition(success, error);