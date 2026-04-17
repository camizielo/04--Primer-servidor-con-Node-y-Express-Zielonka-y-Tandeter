Primer Servidor con Node.js y Express

Este proyecto consiste en la creación de un servidor web básico utilizando Node.js y Express. El servidor permite obtener la hora actual en distintos formatos mediante diferentes rutas.

Tecnologías utilizadas

Node.js
Express
JavaScript (ES Modules)

Instalación

1. Clonar el repositorio
2. Ejecutar en la terminal:

npm install

Ejecución

node src/index.js

Rutas disponibles

/
Muestra un mensaje de bienvenida.

/hora
Devuelve la hora actual en formato HH:MM:SS.

/fecha-completa
Devuelve la fecha y hora completa en formato:
"viernes 17 de abril de 2026, 14:30:00"

Pruebas

Las rutas pueden probarse desde el navegador o utilizando Postman.

Puerto

El servidor corre en:
http://localhost:3000

Extra

Se implementó un manejo de errores 404 personalizado para rutas inexistentes.
