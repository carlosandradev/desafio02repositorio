# Desafío - Mi Repertorio

Aplicación web para gestionar un repertorio de canciones, permitiendo agregar, editar, eliminar y visualizar canciones en una lista.

## Descripción del proyecto
Este sistema backend fue desarrollado con Node.js y Express. Permite la persistencia de datos mediante la manipulación de un archivo JSON local (repertorio.json), cumpliendo con operaciones CRUD completas solicitadas en el desafío.

## Tecnologías utilizadas
* **Backend:** Node.js, Express.
* **Base de datos:** Archivo JSON local (File System).
* **Frontend:** Cliente web HTML/JS (Proporcionado en el material de apoyo).

## Instrucciones de instalación y uso
1.  Clona o descarga este proyecto.
2.  Abre la terminal en la carpeta raíz.
3.  Instala las dependencias ejecutando:
    npm install
4.  Inicia el servidor:
    node index.js
5.  Abre tu navegador web e ingresa a:
    http://localhost:3000

## Endpoints (Rutas API)
* `GET /`: Carga la interfaz web principal.
* `GET /canciones`: Obtiene el listado completo de canciones.
* `POST /canciones`: Registra una nueva canción en el repertorio.
* `PUT /canciones/:id`: Modifica los datos de una canción existente.
* `DELETE /canciones/:id`: Elimina una canción del repertorio.

## Demostración
A continuación se muestra una captura del proyecto en funcionamiento:

![Vista previa del proyecto](./Screenshot%202025-12-16%20at%2011.18.37.png)
