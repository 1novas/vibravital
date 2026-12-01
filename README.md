# Neurobienestar Puente Integral

Crea una aplicación web frontend (sin backend, usando datos mockeados y estado local) para un gimnasio y centro de neurorrehabilitación.

1. Objetivo y Bifurcación Inicial (Pantalla de Entrada): Al entrar a la web, el usuario debe encontrarse con una pantalla de bienvenida limpia, empática y con baja carga cognitiva que le permita elegir claramente entre dos caminos principales:

Soy Paciente o Familiar / Cuidador (enfocado en bienestar, recuperación, claridad y acompañamiento).

Soy Profesional Médico / Sanitario (enfocado en derivación de pacientes, metodología clínica, criterios de admisión y contacto profesional). Debe haber una barra superior sencilla para poder cambiar de perfil en cualquier momento sin perderse.

2. Requisitos estrictos de Accesibilidad Neurológica (UX/UI):

Baja carga cognitiva: Diseño limpio, mucho espacio en blanco, máximo 1 o 2 acciones principales por vista, textos directos y sin jerga innecesaria en la vista de pacientes.

Tipografía y lectura: Fuente sans-serif muy legible, tamaño de texto base generoso (mínimo 18px en cuerpo), interlineado amplio y alto contraste (cumpliendo WCAG AAA donde sea posible).

Interacción motora cómoda: Botones grandes con áreas táctiles amplias y buena separación entre ellos para evitar clics accidentales (pensado para usuarios con temblor o movilidad reducida).

Sin estímulos agresivos: Paleta de colores calmada (tonos verdes suaves, azules serenos, fondos cálidos neutros), cero animaciones bruscas o parpadeos, y foco de teclado muy visible.

3. Estructura y Vistas:

Vista Pacientes:

Hero tranquilizador con botón grande para "Solicitar valoración inicial".

Explicación sencilla de qué es el gimnasio neurológico y a quién ayuda (ictus, Parkinson, esclerosis múltiple, daño cerebral, etc.).

Cómo trabajamos (pasos simples y visuales).

Ubicación, horarios y preguntas frecuentes claras.

Vista Profesionales Médicos:

Enfoque técnico/clínico: metodología de trabajo, objetivos funcionales y comunicación interdisciplinar.

Criterios de derivación y perfil de paciente.

Formulario/acceso rápido para derivar un paciente o solicitar contacto clínico directo.

Módulo de Solicitud / Reserva de Citas (Frontend simulado):

Un flujo guiado paso a paso (wizard con botones grandes) donde el usuario elija: 1) Tipo de perfil (Paciente o Derivación médica), 2) Tipo de sesión (Valoración inicial, Sesión de seguimiento o Consulta profesional), 3) Día y franja horaria preferida, y 4) Datos básicos de contacto.

Al finalizar, mostrar una pantalla de confirmación clara con resumen de la solicitud (todo simulado en estado local, sin conectar a base de datos).

Genera una interfaz cuidada, humana, profesional y 100% responsive.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2b624f95-e485-5814-83ec-4b98ff198113).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
