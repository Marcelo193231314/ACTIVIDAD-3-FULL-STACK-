# ACTIVIDAD-3-FULL-STACK-
## Requisitos previos

Para ejecutar este proyecto necesitas tener instalado:
* Node.js (version 14 o superior).
* Un cliente para probar APIs como Thunder Client o Postman.

## Como ejecutar el proyecto

Sigue estos pasos para poner en marcha el servidor:

1.  Descargar el codigo:
    Clona este repositorio o descarga los archivos en tu computadora.

2.  Instalar dependencias:
    Abre la terminal en la carpeta del proyecto y ejecuta el siguiente comando:
    
    npm install

3.  Iniciar el servidor:
    Ejecuta el siguiente comando:
    
    node server.js
    
    El servidor correra en el puerto 3000.

## Como usar la API

La API funciona en http://localhost:3000.

Pasos para probarla:

1.  Registrarse:
    Haz una peticion POST a /register con un JSON que incluya "username" y "password".

2.  Login:
    Haz una peticion POST a /login con tus datos para obtener el Token de acceso.

3.  Gestionar Productos:
    Para usar las rutas de productos (GET, POST, PUT, DELETE en /productos), debes incluir el Token obtenido en la cabecera de la peticion (Authorization: Bearer Token).
