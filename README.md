# GeoNegocios

Aplicación web de geolocalización geoespacial para analizar puntos candidatos donde instalar un negocio. Incluye frontend con React, Vite, Leaflet y React Leaflet; backend con PHP puro; y base de datos MySQL preparada para XAMPP.

## Estructura

```text
geolocalizacion-negocios/
├── backend/
│   └── api/
│       ├── conexion.php
│       ├── obtener_ubicaciones.php
│       ├── guardar_ubicacion.php
│       ├── editar_ubicacion.php
│       └── eliminar_ubicacion.php
├── database/
│   └── geolocalizacion_negocios.sql
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── components/
        └── services/
```

## Base de datos

1. Abre XAMPP.
2. Inicia Apache y MySQL.
3. Entra a `http://localhost/phpmyadmin`.
4. Importa `database/geolocalizacion_negocios.sql`.
5. La base de datos creada se llama `geolocalizacion_negocios`.

## Backend

La carpeta del proyecto debe quedar disponible para Apache en:

```text
C:/xampp/htdocs/geolocalizacion-negocios/
```

El API queda en:

```text
http://localhost/geolocalizacion-negocios/backend/api
```

Endpoints:

```text
GET  /obtener_ubicaciones.php
POST /guardar_ubicacion.php
POST /editar_ubicacion.php
POST /eliminar_ubicacion.php
```

## Frontend

Desde la carpeta `frontend`:

```bash
npm install
npm run dev
```

Abre:

```text
http://localhost:5173
```

Si ya generaste el build con `npm run build` y el proyecto está dentro de `C:/xampp/htdocs/`, también puedes abrir la versión estática servida por Apache:

```text
http://localhost/geolocalizacion-negocios/frontend/dist/
```

Si necesitas cambiar la URL del backend, crea un archivo `.env` dentro de `frontend`:

```bash
VITE_API_URL=http://localhost/geolocalizacion-negocios/backend/api
```

## Funciones incluidas

- Mapa interactivo centrado en Ciudad de México.
- Marcadores por estado: disponible, en análisis y no recomendado.
- Popups con información completa de cada ubicación.
- Registro de nuevas ubicaciones.
- Captura de latitud y longitud al hacer clic en el mapa.
- Filtros por nombre, tipo de negocio, estado, afluencia y competencia.
- Lista de ubicaciones con acciones para ver en mapa, editar y eliminar.
- API REST básica en PHP con validación y consultas preparadas.
- Script SQL con tabla y datos iniciales.
