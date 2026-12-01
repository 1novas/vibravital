# VibraVital

Aplicación web frontend para un gimnasio neurológico y centro de neurorrehabilitación, orientada a pacientes, familias y profesionales sanitarios.

## Características

- Pantalla de bienvenida con dos perfiles: pacientes/familias y profesionales sanitarios.
- Contenido específico para pacientes neurológicos y oncológicos.
- Sección clínica con metodología, criterios de derivación y contacto profesional.
- Wizard de solicitud de cita en 4 pasos con confirmación (simulado en estado local).
- Diseño accesible: tipografía grande, alto contraste, botones amplios y navegación por teclado.
- Interfaz responsive y sin backend; los datos están mockeados.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [TanStack Start](https://tanstack.com/start) / TanStack Router
- [Vite](https://vite.dev/) + [Tailwind CSS 4](https://tailwindcss.com/)
- [Vitest](https://vitest.dev/) + Testing Library

## Desarrollo

Requiere Node.js y npm.

```sh
npm install
npm run dev
```

La app queda disponible en `http://localhost:8080`.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run preview` | Previsualiza el build |
| `npm run lint` | Ejecuta ESLint |
| `npm run format` | Formatea con Prettier |
| `npm test` | Ejecuta los tests |

## Estructura

```
src/
  assets/        Imágenes
  components/    Componentes compartidos (cabecera, pie, testimonios…)
  lib/           Utilidades
  routes/        Rutas de TanStack Router
```
