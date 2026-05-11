# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Sistema de Control de Mantenimiento Vial

Aplicación web desarrollada con React para el registro, monitoreo y análisis de actividades de mantenimiento vial.

El sistema permite registrar actividades realizadas por grupos de trabajo, calcular tiempos de ejecución, clasificar tareas por categorías y visualizar estadísticas mediante gráficos dinámicos.


Funcionalidades
Registro de actividades de mantenimiento vial.
Selección de grupos de trabajo y jefes responsables.
Clasificación por categorías y subcategorías.
Cálculo automático de duración de tareas.
Estados de actividad:
Correcta
Demorada
Falta de foto
Estadísticas automáticas.
Gráficos circulares dinámicos.
Filtros por grupo, categoría y subcategoría.
Cálculo de tiempo promedio, mínimo y máximo.
Persistencia de datos con localStorage.
Consumo de API de hora oficial.
Diseño responsive para laptop y dispositivos móviles.


Tecnologías utilizadas
React
Vite
React Router DOM
Context API
Recharts
CSS
Fetch API
localStorage

Hooks utilizados
useState
useEffect
useContext
useMemo

Estructura del Proyecto: 
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   ├── Clock.jsx
│
├── pages/
│   ├── Tasks.jsx
│   ├── Stats.jsx
│
├── context/
│   ├── TaskContext.jsx
│
├── styles/
│
├── App.jsx
├── main.jsx


Funcionalidades principales
Registro de actividades

El sistema permite registrar:

grupo de trabajo
jefe responsable
kilómetro de actividad
categoría
subcategoría
hora de inicio
hora de finalización
estado de la actividad


Estadísticas dinámicas

La aplicación genera estadísticas automáticas mediante filtros por:

grupo
categoría
subcategoría

También calcula:

tiempo promedio
tiempo mínimo
tiempo máximo

de cada subcategoría.


Gráficos

Se implementaron gráficos circulares usando la librería Recharts para representar visualmente:

tareas correctas
tareas demoradas
tareas con falta de foto


Persistencia de datos

La información registrada se almacena automáticamente usando localStorage.

Consumo de API

Se implementó una API externa para mostrar:

fecha oficial
hora oficial

en tiempo real.

API utilizada:
https://timeapi.io

Diseño Responsive

La interfaz fue adaptada para:

laptops
tablets
dispositivos móviles

mediante CSS responsive y layouts dinámicos.

AUTORA: Ariana Montes Aragon