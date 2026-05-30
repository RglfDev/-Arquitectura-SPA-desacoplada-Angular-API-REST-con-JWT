# Arquitectura SPA Desacoplada: Angular + API REST con JWT

Proyecto demostrativo que muestra cómo construir una arquitectura SPA desacoplada: un frontend en **Angular 21** que consume una **API REST en Express + TypeScript**, con **autenticación JWT** y una arquitectura de código organizada por capas.

---

## Estructura del proyecto

```
spa-rest-demo/
├── src/                        → Frontend Angular
│   └── app/
│       ├── models/             → Interfaces TypeScript
│       ├── repositories/       → Capa de consultas HTTP
│       ├── services/           → Lógica de negocio y estado
│       ├── interceptors/       → Interceptor JWT automático
│       └── components/
│           ├── products/       → Tabla CRUD + panel de detalle
│           └── api-tester/     → Tester de API integrado
└── api/                        → Backend Express + TypeScript
    └── src/
        ├── auth/auth.ts        → JWT: token genérico + middleware verifyToken
        ├── data/mock.ts        → Datos simulados en memoria
        ├── routes/             → Endpoints REST
        └── server.ts           → Servidor Express
```

---

## Cómo arrancar

Necesitas **dos terminales** abiertas a la vez.

### Terminal 1 — API Express
```bash
cd api
npm install
npm run dev
# → http://localhost:3000
```

### Terminal 2 — Angular
```bash
npm install
ng serve --open
# → http://localhost:4200
```

O ejecuta directamente `start.bat` en Windows para abrir ambas terminales de golpe.

---

## Endpoints disponibles

| Método   | Endpoint              | Auth | Descripción           |
|----------|-----------------------|------|-----------------------|
| GET      | /api/auth/token       | No   | Obtener JWT genérico  |
| GET      | /api/products         | Sí   | Listar productos      |
| GET      | /api/products/:id     | Sí   | Obtener producto      |
| GET      | /api/products/stats   | Sí   | Estadísticas          |
| POST     | /api/products         | Sí   | Crear producto        |
| PUT      | /api/products/:id     | Sí   | Actualizar producto   |
| DELETE   | /api/products/:id     | Sí   | Eliminar producto     |
| POST     | /api/products/reset   | Sí   | Restaurar datos mock  |

---

## Tecnologías

- **Angular 21** — Frontend SPA
- **Bootstrap 5** — Estilos base
- **Express 4 + TypeScript** — API REST
- **jsonwebtoken** — Autenticación JWT
- **Node.js 20**

---

## Autor

Máster en Desarrollo Full Stack + Arquitecturas Cloud — Tajamar Tech · 2025-2026
