# Trabajo Final - Talento Tech - NodeJS

API REST para la gestión de productos desarrollada con Node.js, Express, Firebase Cloud Firestore y autenticación mediante JWT.

## Tecnologías utilizadas

- **Node.js** con ESModules (`"type": "module"`)
- **Express** (`^5.3.0`)
- **CORS** (`^2.8.6`)
- **body-parser** (`^2.4.0`)
- **dotenv** (`^18.0.10`)
- **Firebase / Cloud Firestore** (`^13.4.0`)
- **jsonwebtoken** (`^9.0.3`)

## Instalación y configuración

1. Clonar el repositorio:

```bash
git clone https://github.com/Bertolini-Victor/TrabajoFinal-TalentoTech-NodeJS-Bertolini-Victor.git
cd TrabajoFinal-TalentoTech-NodeJS-Bertolini-Victor
```

2. Instalar las dependencias:

```bash
npm install
```

3. Configurar las variables de entorno:

Copiar el archivo `.env.example` a `.env` y completar los valores correspondientes (credenciales de Firebase, secreto JWT y credenciales de administrador):

```bash
cp .env.example .env
```

4. Iniciar el servidor:

```bash
npm run start
```

El servidor quedará escuchando en `http://localhost:3000` (o el puerto configurado en `PORT`).

## Endpoints

### Autenticación

| Método | Ruta | Descripción | Autenticación |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Valida credenciales (`email`, `password`) y devuelve un Bearer Token JWT | Pública |

Ejemplo de cuerpo de petición para `POST /auth/login`:

```json
{
  "email": "admin@talentotech.com",
  "password": "admin123"
}
```

### Productos

| Método | Ruta | Descripción | Autenticación |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Devuelve todos los productos almacenados en Firestore | Pública |
| `GET` | `/api/products/:id` | Devuelve el producto correspondiente al ID indicado | Pública |
| `POST` | `/api/products/create` | Crea un nuevo producto en Firestore | Bearer Token |
| `DELETE` | `/api/products/:id` | Elimina el producto correspondiente al ID indicado | Bearer Token |

Ejemplo de cuerpo de petición para `POST /api/products/create`:

```json
{
  "title": "Mousepad XL Gamer",
  "price": 14500,
  "category": "accesorios",
  "description": "Mousepad antideslizante 80x30cm"
}
```

Para las rutas protegidas, incluir el header:

```text
Authorization: Bearer <token>
```

### Manejo de errores

- **400 Bad Request:** datos obligatorios faltantes o inválidos.
- **401 Unauthorized:** credenciales inválidas o token de autenticación ausente.
- **403 Forbidden:** token inválido o expirado.
- **404 Not Found:** producto inexistente o ruta desconocida.
- **500 Internal Server Error:** error inesperado en el servidor o en la comunicación con Firestore.

## Estructura del proyecto

```text
.
├── index.js
├── package.json
├── .env.example
├── .gitignore
├── README.md
└── src/
    ├── config/
    │   ├── firebase.js
    │   └── jwt.js
    ├── controllers/
    │   ├── auth.controller.js
    │   └── products.controller.js
    ├── middlewares/
    │   └── auth.middleware.js
    ├── models/
    │   └── products.model.js
    ├── routes/
    │   ├── auth.routes.js
    │   └── products.routes.js
    └── services/
        ├── auth.service.js
        └── products.service.js
```

## Autor

**Victor Bertolini** - [Perfil de GitHub](https://github.com/Bertolini-Victor)
