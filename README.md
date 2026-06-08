# Consumo de API json-server con JavaScript

Ejercicio de operaciones **CRUD** consumiendo una API REST falsa creada con
[**json-server v0.17.4**](https://github.com/typicode/json-server/tree/v0.17.4),
usando **JavaScript puro** (`fetch`) y formularios HTML.

## Contenido del repositorio

```
.
├── db.json            # Base de datos fake (recurso "posts")
├── package.json       # Dependencia json-server 0.17.4 + script para levantar la API
├── index.html         # Página web con formularios y tabla
├── css/styles.css     # Estilos
├── js/app.js          # Lógica CRUD con fetch (peticiones asíncronas)
└── postman/           # Colección de Postman lista para importar
```

## 1. Crear la db fake y levantar la API

Requiere [Node.js](https://nodejs.org/).

```bash
# Instalar json-server (queda fijado en la versión 0.17.4)
npm install

# Levantar la API en el puerto 3000
npm run api
```

La API queda disponible en **http://localhost:3000/posts**.

> El comando equivale a: `json-server --watch db.json --port 3000`

## 2. Endpoints disponibles (recurso `posts`)

| Operación | Método | URL |
|-----------|--------|-----|
| Listar todos | `GET` | `/posts` |
| Obtener uno | `GET` | `/posts/:id` |
| Crear | `POST` | `/posts` |
| Reemplazar | `PUT` | `/posts/:id` |
| Actualizar parcial | `PATCH` | `/posts/:id` |
| Eliminar | `DELETE` | `/posts/:id` |

## 3. Probar con Postman

1. Abre Postman → **Import**.
2. Selecciona el archivo `postman/json-server-CRUD.postman_collection.json`.
3. Asegúrate de que la API esté levantada (`npm run api`).
4. Ejecuta cada petición de la colección (GET, POST, PUT, PATCH, DELETE).

Ejemplo de cuerpo (body, `raw` → JSON) para **POST / PUT**:

```json
{
  "title": "Nuevo post desde Postman",
  "body": "Contenido de ejemplo",
  "userId": 1
}
```

## 4. Página web (forms + fetch)

Con la API levantada, abre `index.html` en el navegador
(recomendado con un servidor estático, p. ej. la extensión **Live Server** de VS Code,
o `npx serve`).

La página permite:

- **Crear** publicaciones con el formulario (POST).
- **Listar** todas las publicaciones en una tabla (GET).
- **Editar** una publicación cargándola en el formulario (PUT).
- **Eliminar** publicaciones (DELETE).

Todas las peticiones son **asíncronas** con `fetch` y `async/await`, siguiendo los
ejemplos de la [guía de json-server / JSONPlaceholder](https://jsonplaceholder.typicode.com/guide/).

### Ejemplo de petición (de la guía)

```javascript
// POST - crear un recurso
fetch('http://localhost:3000/posts', {
  method: 'POST',
  body: JSON.stringify({ title: 'foo', body: 'bar', userId: 1 }),
  headers: { 'Content-Type': 'application/json' }
})
  .then((response) => response.json())
  .then((json) => console.log(json))
```
