# 🛍️ API REST de productos

API desarrollada por Leonardo Keienburg

API desarrollada con **Node.js** y **Express** para consultar y administrar productos de una tienda. Utiliza **Firebase Firestore** como base de datos y **JWT** para proteger las rutas de productos.

> Proyecto integrador de Node.js · Backend REST

## ✨ Características

- Consulta, creación y eliminación de productos.
- Persistencia de datos en Firebase Firestore.
- Inicio de sesión y autenticación mediante JSON Web Tokens.
- Rutas protegidas con middleware de autenticación.
- Configuración de CORS y lectura de cuerpos JSON.
- Manejo de errores para rutas inexistentes y solicitudes inválidas.
- Organización por capas: rutas, controladores, servicios, modelos y middleware.

## 🧰 Tecnologías

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat&logo=firebase&logoColor=black)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white)

## 📁 Estructura del proyecto

```text
.
├── index.js
└── src/
    ├── controllers/       # Lógica de las solicitudes HTTP
    ├── data/              # Inicialización y conexión con Firebase
    ├── middlewares/       # Autenticación JWT
    ├── models/            # Acceso a Firestore
    ├── public/            # Página de bienvenida
    ├── routes/            # Rutas de productos y autenticación
    ├── services/          # Lógica de negocio
    └── utils/              # Generación de tokens
```

## 🚀 Instalación y ejecución

### Requisitos previos

- [Node.js](https://nodejs.org/) instalado.
- Un proyecto de Firebase con **Cloud Firestore** habilitado.

### Pasos

1. Clona el repositorio y entra al directorio:

   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd projecto-node-js
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

   También puedes usar `pnpm install`, el gestor indicado por el proyecto.

3. Crea un archivo `.env` en la raíz y completa las variables:

   ```env
   FIREBASE_API_KEY=tu_api_key
   FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
   FIREBASE_PROJECT_ID=tu_project_id
   FIREBASE_STORAGE_BUCKET=tu_proyecto.firebasestorage.app
   FIREBASE_APP_ID=tu_app_id
   JWT_SECRET_KEY=una_clave_secreta_larga
   ```

   La configuración de Firebase debe corresponder a tu proyecto. No compartas ni subas archivos `.env` o secretos reales al repositorio.

4. Inicia el servidor:

   ```bash
   npm run start
   ```

La API queda disponible en `http://localhost:3000`.

## 🔐 Autenticación

Envía las credenciales al endpoint de login:

```http
POST /auth/login
Content-Type: application/json
```

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

Si las credenciales son válidas, la respuesta incluye un token JWT. Inclúyelo en las solicitudes a productos:

```http
Authorization: Bearer <token>
```

El token tiene una vigencia de una hora. Las credenciales de acceso de ejemplo están definidas en el controlador de autenticación; configúralas adecuadamente antes de publicar o desplegar el proyecto.

## 📡 Endpoints disponibles

| Método | Ruta | Descripción | Autenticación |
|---|---|---|---|
| `GET` | `/` | Página de bienvenida | No |
| `POST` | `/auth/login` | Inicia sesión y devuelve un JWT | No |
| `GET` | `/api/productos` | Lista todos los productos | Sí |
| `GET` | `/api/productos/:id` | Obtiene un producto por su ID | Sí |
| `POST` | `/api/productos` | Crea un producto | Sí |
| `DELETE` | `/api/productos/:id` | Elimina un producto por su ID | Sí |

### Crear un producto

```http
POST /api/productos
Authorization: Bearer <token>
Content-Type: application/json
```

```json
{
  "nombre": "Taza de cerámica",
  "cantidad": 12,
  "precio": 8500,
  "descripcion": "Taza artesanal",
  "color": "azul",
  "volumen": "350 ml",
  "categoria": "Hogar"
}
```

`nombre`, `cantidad` y `precio` son campos requeridos. `descripcion`, `color`, `volumen` y `categoria` son opcionales.

## ⚠️ Respuestas de error

- `400 Bad Request`: faltan campos requeridos o hay valores numéricos inválidos.
- `401 Unauthorized`: falta el encabezado de autorización o las credenciales no son válidas.
- `403 Forbidden`: el token es inválido o expiró.
- `404 Not Found`: la ruta o el producto solicitado no existe.
- `500 Internal Server Error`: error interno o de acceso al servicio de datos.

## 🧭 Alcance actual

La implementación actual incluye lectura, creación y eliminación de productos. La actualización de productos (`PUT`/`PATCH`) y la configuración de despliegue en Vercel todavía están pendientes.

---

Hecho como trabajo integrador de **Node.js**.