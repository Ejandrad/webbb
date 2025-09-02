# Web Service de ejemplo (Node.js + Express) para Render

Proyecto ejemplo que expone endpoints REST para gestionar usuarios y puede desplegarse en Render.

## Características
- Endpoint público `/api/usuarios` con métodos GET, POST, PUT, DELETE.
- Respuestas en JSON.
- Conexión a PostgreSQL mediante la variable de entorno `DATABASE_URL`.
- Compatible para desplegar en Render (con `Procfile` o `npm start`).

## Archivos importantes
- `app.js` - punto de entrada de la app.
- `routes/usuarios.js` - rutas REST para usuarios.
- `db/index.js` - manejo de conexión a PostgreSQL.
- `sql/init.sql` - DDL/DML de ejemplo para poblar la tabla `usuarios`.

## Uso local
1. Instalar dependencias:
```bash
npm install
```
2. Copiar `.env.example` a `.env` y configurar `DATABASE_URL`.
3. Inicializar la DB con `sql/init.sql` (psql o cliente de tu preferencia).
4. Ejecutar:
```bash
npm start
```
5. Probar endpoint:
```bash
curl http://localhost:3000/api/usuarios
```

## Despliegue en Render
1. Subir este repositorio a GitHub.
2. En Render, crear un nuevo **Web Service** conectado al repo.
3. Configurar la variable de entorno `DATABASE_URL` (Render permite añadir una DB o conectar a un managed DB).
4. Desplegar; Render usará `npm install` y `npm start` por defecto.

