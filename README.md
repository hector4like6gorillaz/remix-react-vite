# 🚀 Template Empresarial React Router v7

Template **production-ready** diseñado para construir **aplicaciones web escalables, seguras y altamente dinámicas** utilizando **React Router v7**, **Vite**, **Redux Toolkit**, **React Query** y **Docker**.

Esta plantilla está pensada para proyectos empresariales que necesitan:

- Arquitectura escalable
- Autenticación corporativa (Azure AD)
- Manejo avanzado de estado
- Variables de entorno en **runtime**
- Despliegue en contenedores

---

# 📖 Tabla de Contenidos

* [Introducción](#introducción)
* [Stack Tecnológico](#stack-tecnológico)
* [Por qué existe este Template](#por-qué-existe-este-template)
* [Conceptos Clave](#conceptos-clave)
* [Arquitectura del Proyecto](#arquitectura-del-proyecto)
* [Estructura de Carpetas](#estructura-de-carpetas)
* [Variables de Entorno](#variables-de-entorno)
* [Desarrollo](#desarrollo)
* [Data Fetching Strategy](#9-data-fetching-strategy)
* [Authentication](#10-authentication)
* [State Management](#11-state-management)
* [Storage Strategy](#12-storage-strategy)
* [Environment Variables Architecture](#13-environment-variables-architecture)
* [Runtime Configuration System](#14-runtime-configuration-system)
* [Styling System](#15-styling-system)
* [Routing Architecture](#16-routing-architecture)
* [Security Strategy](#17-security-strategy)
* [Project Philosophy](#18-project-philosophy)
* [When to Use This Template](#19-when-to-use-this-template)
* [Autor](#autor)



---

# Introducción

Este proyecto es un **boilerplate de grado empresarial** diseñado para construir aplicaciones web **escalables, seguras y altamente dinámicas**.

Está construido sobre **React Router v7** (la evolución del framework Remix) y optimizado para desplegarse en **entornos contenerizados como Docker o Kubernetes**.

El objetivo principal de este template es proporcionar una **estructura sólida** que resuelva problemas comunes en aplicaciones modernas, como:

- Inyección de variables de entorno en **tiempo de ejecución (Runtime)**
- Autenticación empresarial con **Azure Active Directory**
- Manejo avanzado de estado usando **Redux Toolkit y React Query**
- Arquitectura modular basada en **Feature Based Architecture**
- Preparación para despliegues en **infraestructura containerizada**

Este template permite iniciar proyectos empresariales con una **base robusta desde el primer momento**, evitando tener que diseñar toda la arquitectura desde cero.

# Stack Tecnológico

Este proyecto utiliza tecnologías modernas del ecosistema de React para garantizar **rendimiento, mantenibilidad y escalabilidad**.

| Categoría            | Tecnología      |
| -------------------- | --------------- |
| Core                 | React 19        |
| Routing              | React Router v7 |
| Lenguaje             | TypeScript      |
| Build Tool           | Vite v7         |
| Estado Global        | Redux Toolkit   |
| Estado de Servidor   | React Query     |
| Estilos              | Tailwind CSS v4 |
| Componentes UI       | Ant Design      |
| Iconos               | React Icons     |
| Autenticación        | Azure MSAL      |
| Seguridad            | crypto-js       |
| Cliente HTTP         | Axios           |
| Almacenamiento Local | localforage     |
| DevOps               | Docker          |
| Calidad de Código    | ESLint          |

### Librerías adicionales

- **driver.js** → Tours interactivos dentro de la aplicación
- **react-toastify** → Sistema de notificaciones

# Por qué existe este Template

Cuando los proyectos frontend crecen a nivel empresarial, normalmente necesitan ser **contenedorizados con Docker** y posteriormente **orquestados con Kubernetes**.

Sin embargo, el stack tradicional **React + Vite (SPA)** presenta una limitación importante:

Las **variables de entorno se inyectan en tiempo de compilación (build-time)**.

Esto rompe uno de los principios fundamentales de Docker:

> **Build Once, Deploy Anywhere**

En este escenario se termina generando **una imagen distinta por cada entorno**:

- Desarrollo
- QA
- Producción

Este template soluciona ese problema integrando:

- **React Router v7**
- **Servidor personalizado Node + Express**

Esto permite:

- Inyectar variables de entorno **en tiempo de ejecución (runtime)**
- Usar **una única imagen Docker para todos los entornos**
- Configurar dinámicamente el frontend al iniciar el contenedor

# Conceptos Clave

Para entender cómo funciona este proyecto es importante conocer los siguientes conceptos.

---

## Variables de entorno en Runtime

Las variables de entorno **no se inyectan en build**.

En su lugar, el **servidor Express** lee las variables del sistema y las expone al cliente mediante:

```javascript
window.__ENV__
```

Esto permite que la aplicación se configure dinámicamente según el entorno.

Smart Proxy (FORCE_PROXY)
Durante desarrollo local se utiliza un proxy de Vite para evitar problemas de CORS.
Valores posibles:
true → usa proxy local
false → usa backend real

Peticiones API Seguras
El proyecto utiliza instancias separadas de Axios:
SERVICE → peticiones públicas
AUTHSERVICE → peticiones autenticadas
Los interceptores automáticamente:
Obtienen el token encriptado de localForage
Lo desencriptan
Lo agregan al header de la petición

---

# Arquitectura del Proyecto

La arquitectura del proyecto sigue un enfoque **híbrido** combinando:

- **SSR (Server Side Rendering)**
- **Client Side Rendering**

y está estructurada mediante **Feature Based Architecture**.

---

## ¿Por qué usar un enfoque híbrido?

Aunque React Router v7 soporta SSR mediante loaders, muchos entornos backend presentan **Cold Starts** (tiempo de arranque cuando el servicio está inactivo).

Si todo el fetching inicial dependiera del SSR, el usuario vería **una pantalla en blanco** mientras el backend se inicia.

Para evitar esto:

- La lógica de llamadas a API se abstrae a **Custom Hooks**
- Se utiliza **React Query** para manejar el fetching
- La UI puede renderizarse inmediatamente con **skeleton loaders**

---

## Principios Arquitectónicos

### Feature Based Architecture

El código se organiza por **dominio de negocio**, no por tipo de archivo.

Ejemplo de features:

- Login
- Dashboard
- Home

Cada feature contiene:

- API
- Hooks
- Interfaces
- Páginas

---

### Infraestructura Compartida

Todo lo reutilizable vive en:

/shared

Ejemplos:

- seguridad
- componentes UI genéricos
- configuración de Axios
- utilidades

---

### Abstracción de API

Las llamadas al backend se centralizan y se dividen en:

- **services**
- **queries**
- **mutations**

# Estructura de Carpetas

El proyecto sigue una arquitectura **modular y escalable**, organizada por **dominio de negocio (features)** y **recursos compartidos (shared)**.

Esto permite que el código crezca de forma ordenada y que cada módulo sea fácil de mantener o extender.

---

## Estructura General

```bash
app
│
├── assets
│   ├── fonts
│   ├── images
│   └── lotties
│
├── features
│   ├── home
│   │   ├── api
│   │   ├── hooks
│   │   ├── pages
│   │   └── interfaces
│   │
│   ├── dashboard
│   │   ├── api
│   │   ├── hooks
│   │   └── pages
│
├── interfaces
│   ├── errors
│   └── global
│
├── routes
│   └── rutas basadas en archivos de React Router
│
├── shared
│   ├── components
│   ├── configs
│   ├── hooks
│   ├── http
│   ├── integrations
│   ├── storage
│   └── utils
│
├── store
│   ├── slices
│   └── index.ts
│
├── styles
│   ├── globals.css
│   └── theme
│
└── root.tsx
```

---

# Descripción de Carpetas

## assets

Contiene todos los recursos estáticos utilizados por la aplicación.

```
assets
```

Ejemplos:

- imágenes
- fuentes
- animaciones lottie
- iconos personalizados

---

## features

Aquí vive **la lógica de negocio de la aplicación**.

Cada carpeta representa una **feature o módulo funcional del sistema**.

Ejemplos:

- login
- dashboard
- home
- usuarios
- reportes

Dentro de cada feature pueden existir carpetas como:

```
api
hooks
pages
interfaces
constants
```

Esto permite que cada módulo sea **autosuficiente y desacoplado**.

---

## interfaces

Define **tipos globales de TypeScript** utilizados en diferentes partes de la aplicación.

Ejemplos:

- interfaces de errores
- tipos compartidos
- estructuras base de respuestas API

---

## routes

Contiene las **rutas basadas en archivos** utilizadas por React Router.

Aquí se definen las páginas accesibles por URL.

---

## shared

Contiene **infraestructura reutilizable** que puede ser utilizada por múltiples features.

Ejemplos:

```
shared
```

### components

Componentes reutilizables globales como:

- tablas
- modales
- loaders
- layouts

### configs

Configuraciones globales del sistema.

Ejemplos:

- variables de entorno
- configuración de Azure
- mapas de rutas
- configuraciones generales

### hooks

Custom hooks reutilizables en diferentes partes de la aplicación.

### http

Configuración del cliente HTTP.

Ejemplo:

- instancias de Axios
- interceptores
- manejo de tokens

### integrations

Integraciones externas como:

- autenticación con Azure
- librerías externas

### storage

Gestión de almacenamiento local.

Ejemplos:

- localForage
- almacenamiento seguro
- cifrado de datos

### utils

Funciones utilitarias compartidas.

Ejemplos:

- formateadores
- validaciones
- helpers generales

---

## store

Configuración del **estado global de la aplicación** utilizando Redux Toolkit.

Ejemplo:

```
store
```

Contiene:

- slices
- reducers
- configuración del store

---

## styles

Contiene los estilos globales del proyecto.

Ejemplos:

```
styles
```

- estilos globales
- configuración de Tailwind
- temas visuales

---

## root.tsx

Archivo raíz de la aplicación.

Se encarga de:

- inicializar React Router
- cargar proveedores globales
- renderizar el layout principal de la aplicación

# Variables de Entorno

Las variables de entorno se gestionan desde:

app/shared/configs

El sistema divide la lógica en **tres archivos**.

| Archivo         | Función                              |
| --------------- | ------------------------------------ |
| `env.shared.ts` | Define el tipado TypeScript          |
| `env.server.ts` | Lee variables desde `process.env`    |
| `env.client.ts` | Lee variables desde `window.__ENV__` |

Esto evita inconsistencias entre **SSR y cliente**.

---

## Variables requeridas

```
API_BASE_URL=http://tu-backend-api.com

FORCE_PROXY=true

STORAGE_ENCRYPTION_KEY=tu_clave_de_encriptacion

AZURE_REDIRECT_URI=http://localhost:5173/

AZURE_TENANT_ID=tu_tenant_id

AZURE_CLIENT_ID=tu_client_id

AZURE_JWKS_URL=url_de_jwks_azure
```

# Desarrollo

Esta sección explica cómo preparar el entorno local, ejecutar el proyecto y generar builds para producción.

---

## Prerrequisitos

Asegúrate de tener instaladas las siguientes herramientas:

- **Node.js v22 o superior**
- **npm** o **yarn**

Puedes verificar tus versiones con:

```bash
node -v
npm -v
```

---

## Instalación

Clona el repositorio e instala las dependencias del proyecto.

### Usando npm

```bash
npm install
```

### Usando yarn

```bash
yarn install
```

---

## Ejecutar el proyecto en desarrollo

Para iniciar el servidor de desarrollo con **Hot Module Replacement (HMR)**:

### npm

```bash
npm run dev
```

### yarn

```bash
yarn dev
```

Una vez iniciado, la aplicación estará disponible en:

```
http://localhost:5173
```

---

## Modos de entorno disponibles

El proyecto soporta diferentes configuraciones de entorno utilizando `vite --mode`.

```bash
npm run dev:dev
npm run dev:qa
npm run dev:prod
npm run dev:localdev
```

Cada comando carga variables de entorno distintas según el archivo correspondiente:

```
.env.dev
.env.qa
.env.prod
.env.localdev
```

Esto permite simular distintos entornos durante el desarrollo.

---

## Construcción para producción

Para generar el build optimizado del proyecto:

```bash
npm run build
```

Este comando generará la carpeta de salida con los archivos necesarios para producción.

---

## Ejecutar el servidor en producción

Después de construir el proyecto, puedes iniciar el servidor de producción con:

```bash
npm start
```

El servidor Express cargará el build generado y expondrá la aplicación lista para ser desplegada.

---

## Puertos por defecto

| Servicio    | Dirección                   |
| ----------- | --------------------------- |
| Frontend    | http://localhost:5173       |
| API Backend | definido por `API_BASE_URL` |

Durante el desarrollo, el proxy de Vite intercepta automáticamente las peticiones hacia:

```
/api
```

y las redirige al backend configurado.

```

```

## 9. Data Fetching Strategy

La estrategia de consumo de datos del proyecto está diseñada para mantener **separación de responsabilidades**, **caché eficiente** y **código mantenible**.

El flujo de peticiones se organiza en tres capas principales:

```
api → hooks → UI
```

---

### 1. Capa API

Cada **feature** define sus servicios de API dentro de:

```
features/<feature>/api
```

Aquí se implementan funciones responsables de realizar peticiones HTTP utilizando **Axios**.

Ejemplo:

```
features/users/api/getUsers.ts
features/dashboard/api/getStats.ts
```

Estas funciones **solo se encargan de llamar al backend**.

---

### 2. Capa de Hooks

Las llamadas a la API se consumen mediante **custom hooks** que utilizan **React Query**.

Ubicación:

```
features/<feature>/hooks
```

Ejemplo:

```
features/users/hooks/useUsers.ts
```

Los hooks manejan:

- caching
- re-fetching automático
- loading states
- error states

Esto permite que los componentes UI se mantengan **simples y declarativos**.

---

### 3. Uso en la UI

Los componentes o páginas simplemente consumen el hook:

```tsx
const { data, isLoading, error } = useUsers()
```

Esto elimina la necesidad de manejar manualmente:

- estados de loading
- manejo de errores
- sincronización de datos

---

### Beneficios de esta estrategia

- Separación clara entre **infraestructura y UI**
- Caché automática gracias a **React Query**
- Fácil reutilización de lógica de datos
- Código más limpio y predecible

---

# 10. Authentication

El sistema de autenticación del proyecto está diseñado para integrarse con **Azure Active Directory (Azure AD)** utilizando **MSAL**.

Esto permite implementar **Single Sign-On (SSO)** en entornos empresariales.

---

## Flujo de autenticación

El proceso de autenticación sigue el siguiente flujo:

```
Usuario → Azure Login → Azure Token → Backend Validation → Aplicación
```

1. El usuario inicia sesión mediante **Azure AD**.
2. Azure devuelve un **token de autenticación**.
3. El token se envía al backend para validación.
4. Una vez validado, el usuario obtiene acceso a la aplicación.

---

## Configuración

La configuración de Azure se encuentra en:

```
shared/configs
```

Ejemplo de variables necesarias:

```
AZURE_CLIENT_ID
AZURE_TENANT_ID
AZURE_REDIRECT_URI
AZURE_JWKS_URL
```

Estas variables permiten configurar la conexión con Azure.

---

## Manejo de tokens

Los tokens obtenidos durante la autenticación se almacenan de forma segura utilizando:

- **localForage**
- **cifrado con crypto-js**

Esto evita almacenar tokens en texto plano.

---

## Seguridad en las peticiones

Las peticiones autenticadas utilizan una instancia dedicada de Axios.

Durante cada request:

1. Se obtiene el token almacenado.
2. Se desencripta.
3. Se agrega al header Authorization.

Ejemplo:

```
Authorization: Bearer <token>
```

Esto permite que el backend valide cada petición correctamente.

---

# 11. State Management

El proyecto utiliza una estrategia híbrida de manejo de estado combinando:

- **Redux Toolkit**
- **React Query**

Cada herramienta cumple un rol específico dentro de la aplicación.

---

## React Query

React Query se utiliza para manejar **estado relacionado con el servidor**.

Ejemplos:

- datos obtenidos de APIs
- listas de recursos
- información que puede ser cacheada

Ventajas:

- caching automático
- re-fetching inteligente
- sincronización de datos

---

## Redux Toolkit

Redux se utiliza para manejar **estado global de la aplicación**.

Ejemplos:

- estado de autenticación
- información del usuario
- configuración de UI
- estado global compartido

Ubicación del store:

```
app/store
```

Ejemplo de estructura:

```
store
 ├ slices
 └ index.ts
```

---

## Principio de separación

El proyecto sigue la regla:

```
Server State → React Query
Global UI State → Redux
```

Esto evita sobrecargar Redux con datos provenientes del backend.

---

# 12. Storage Strategy

El almacenamiento local del proyecto está diseñado para ser **seguro, persistente y compatible con múltiples navegadores**.

Para ello se utiliza:

```
localForage
```

---

## ¿Por qué localForage?

A diferencia de `localStorage`, **localForage utiliza IndexedDB internamente**, lo que ofrece:

- mayor capacidad de almacenamiento
- operaciones asincrónicas
- mejor rendimiento

---

## Ubicación

La lógica de almacenamiento se encuentra en:

```
shared/storage
```

Aquí se centralizan las funciones para:

- guardar datos
- leer datos
- eliminar datos

---

## Seguridad

La información sensible se almacena utilizando **cifrado** mediante:

```
crypto-js
```

Antes de guardar datos sensibles:

1. Se encriptan con una clave definida en las variables de entorno.
2. Se almacenan en localForage.

Al recuperarlos:

1. Se desencriptan
2. Se devuelven a la aplicación

---

## Variables de configuración

La clave de cifrado se define mediante:

```
STORAGE_ENCRYPTION_KEY
```

Esto permite cambiar la clave según el entorno.

---

## Ejemplos de uso

El almacenamiento se utiliza principalmente para:

- tokens de autenticación
- información de sesión
- preferencias del usuario
- datos persistentes de la aplicación

## 13. Environment Variables Architecture

El proyecto utiliza una arquitectura de variables de entorno diseñada para funcionar correctamente en **aplicaciones contenerizadas**, evitando los problemas clásicos de las aplicaciones SPA donde las variables se inyectan únicamente durante el proceso de build.

Para resolver este problema, el template implementa un sistema dividido en **tres capas**.

---

### Arquitectura

```id="envarch1"
env.server.ts  →  servidor (Node / Express)
env.client.ts  →  cliente (browser)
env.shared.ts  →  tipado compartido
```

---

### env.shared.ts

Define el **contrato de tipos de TypeScript** para todas las variables de entorno utilizadas en el proyecto.

Esto garantiza consistencia entre:

- cliente
- servidor
- tipado TypeScript

Ejemplo simplificado:

```ts id="envarch2"
export type AppEnv = {
  API_BASE_URL: string
  FORCE_PROXY: boolean
  STORAGE_ENCRYPTION_KEY: string
  AZURE_REDIRECT_URI: string
  AZURE_TENANT_ID: string
  AZURE_CLIENT_ID: string
  AZURE_JWKS_URL: string
}
```

---

### env.server.ts

Se ejecuta únicamente en el **lado del servidor**.

Su responsabilidad es leer las variables definidas en:

- `.env`
- `.env.dev`
- `.env.prod`
- variables del sistema
- secrets inyectados por CI/CD

Ejemplo:

```ts id="envarch3"
export function getServerEnv() {
  return {
    API_BASE_URL: process.env.API_BASE_URL || '',
    FORCE_PROXY: process.env.FORCE_PROXY || 'false',
    STORAGE_ENCRYPTION_KEY: process.env.STORAGE_ENCRYPTION_KEY || '',
  }
}
```

---

### env.client.ts

Se ejecuta únicamente en el **lado del cliente**.

Las variables no se leen directamente desde `process.env`, sino desde:

```id="envarch4"
window.__ENV__
```

Esto permite que el servidor **inyecte las variables dinámicamente al iniciar la aplicación**.

Ejemplo:

```ts id="envarch5"
export function getClientEnv() {
  return (window as any).__ENV__
}
```

---

### Beneficios de esta arquitectura

- tipado consistente entre cliente y servidor
- soporte para **runtime configuration**
- compatible con **Docker y Kubernetes**
- evita recompilar la aplicación para cada entorno
- facilita integración con **CI/CD**

---

## 14. Runtime Configuration System

Uno de los objetivos principales de este template es permitir que la aplicación se configure **en tiempo de ejecución (runtime)** y no únicamente durante el proceso de build.

Esto es fundamental para aplicaciones que se despliegan mediante **Docker** o **infraestructura cloud**.

---

### Problema en aplicaciones SPA tradicionales

En aplicaciones construidas con **Vite o React SPA tradicional**, las variables de entorno se inyectan durante el build.

Esto obliga a generar **una imagen distinta por entorno**:

```id="runtime1"
build-dev
build-qa
build-prod
```

Lo cual rompe el principio de contenedores:

```
Build once, deploy anywhere
```

---

### Solución implementada

Este template utiliza un **servidor Node + Express** que inyecta las variables de entorno en el HTML inicial.

El flujo funciona de la siguiente manera:

```id="runtime2"
Docker / Sistema
      ↓
process.env
      ↓
env.server.ts
      ↓
window.__ENV__
      ↓
env.client.ts
      ↓
Aplicación React
```

---

### Inyección en el cliente

Durante el render inicial del servidor se expone el objeto:

```id="runtime3"
window.__ENV__
```

Ejemplo:

```javascript
window.__ENV__ = {
  API_BASE_URL: '...',
  AZURE_CLIENT_ID: '...',
  AZURE_TENANT_ID: '...',
}
```

De esta forma la aplicación React puede acceder a la configuración **sin necesidad de recompilar el proyecto**.

---

### Ventajas del runtime configuration

- una sola imagen Docker para todos los entornos
- cambios de configuración sin recompilar
- mejor integración con pipelines CI/CD
- mayor flexibilidad en despliegues cloud

---

## 15. Styling System

El sistema de estilos del proyecto está construido utilizando **Tailwind CSS v4**, la versión más reciente del framework.

A diferencia de versiones anteriores, **Tailwind v4 elimina la necesidad de un archivo `tailwind.config.js` tradicional**, simplificando considerablemente la configuración.

---

### Ubicación de estilos

Los estilos del proyecto se organizan dentro de:

```id="style1"
app/styles
```

Ejemplo de estructura:

```id="style2"
styles
├ globals.css
├ theme
└ utilities
```

---

### Filosofía de estilos

El proyecto sigue un enfoque basado en:

- **utility-first styling**
- componentes reutilizables
- consistencia visual

Los estilos globales definen:

- colores base
- tipografía
- layouts
- variables visuales del sistema

---

### Sistema de colores

Los colores principales del proyecto se definen dentro de los archivos de estilos del sistema.

Esto permite centralizar la identidad visual y reutilizar los valores en toda la aplicación.

Ejemplos típicos:

- colores primarios
- colores secundarios
- estados de UI (success, warning, error)

---

### Integración con componentes

Los componentes utilizan clases Tailwind directamente en JSX.

Ejemplo:

```tsx id="style3"
<button className="bg-primary text-white px-4 py-2 rounded">Guardar</button>
```

Esto permite crear interfaces de usuario de forma rápida y consistente.

---

### Arquitectura de estilos

El sistema de estilos se divide en tres niveles:

```id="style4"
global styles
component styles
feature styles
```

Esto permite mantener un balance entre:

- reutilización
- encapsulamiento
- consistencia visual

## 16. Routing Architecture

El proyecto utiliza **React Router v7** con un enfoque de **File-Based Routing combinado con Route Configuration**.

Esto permite mantener una estructura de rutas **declarativa, modular y fácil de mantener**.

---

### Definición de rutas

Las rutas se definen mediante `RouteConfig` en un archivo central que utiliza las utilidades de:

```ts id="route1"
@react-router/dev/routes
```

Ejemplo simplificado del sistema de rutas:

```ts id="route2"
import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
  index('routes/_index.tsx'),

  route('close-session', 'routes/close-session.tsx'),
  route('home', 'routes/home.tsx'),

  route('', 'routes/SplashInit.tsx', [
    route('', 'routes/hideOnAutenticated.tsx', [
      route('login', 'routes/login.tsx'),
    ]),
    route('', 'routes/PrivateRoute.tsx', [
      route('', 'routes/MainLayout.tsx', [
        route('dashboard', 'routes/dashboard.tsx'),
      ]),
    ]),
  ]),

  route('*', 'routes/404.tsx'),
]
```

---

### Capas del sistema de rutas

El sistema de navegación está organizado en varias capas que controlan el acceso y la inicialización de la aplicación.

---

#### SplashInit

Es el primer componente que se ejecuta al iniciar la aplicación.

Responsabilidades:

- inicializar configuración global
- validar sesión del usuario
- cargar información inicial necesaria
- redirigir al flujo correspondiente

---

#### hideOnAutenticated

Este guard evita que usuarios autenticados accedan a páginas públicas como:

```id="route3"
login
registro
recuperación de contraseña
```

Si el usuario ya está autenticado, se redirige automáticamente al dashboard.

---

#### PrivateRoute

Este guard protege rutas privadas del sistema.

Antes de renderizar una página protegida:

1. Verifica si existe un token válido
2. Verifica que el usuario esté autenticado
3. Permite o bloquea el acceso

Si la validación falla, el usuario es redirigido al login.

---

#### MainLayout

Define el layout principal de la aplicación autenticada.

Aquí se renderizan componentes comunes como:

- sidebar
- navbar
- contenedores principales
- breadcrumbs

Las páginas internas se renderizan dentro del layout mediante `Outlet`.

---

### Rutas centralizadas

Las rutas también pueden definirse mediante un mapa centralizado:

```id="route4"
shared/routes/routesMap
```

Esto permite:

- evitar rutas hardcodeadas
- reutilizar paths
- mantener consistencia en toda la aplicación.

---

## 17. Security Strategy

La seguridad del proyecto se basa en varias capas diseñadas para proteger la información del usuario y garantizar comunicaciones seguras con el backend.

---

### Autenticación basada en tokens

El sistema utiliza **tokens JWT** obtenidos durante el proceso de autenticación con Azure.

Estos tokens se utilizan para autenticar cada petición hacia el backend.

---

### Axios Interceptors

Las peticiones HTTP se gestionan mediante instancias de **Axios configuradas con interceptores**.

Durante cada request:

1. Se obtiene el token almacenado en el sistema de almacenamiento.
2. El token se desencripta.
3. Se agrega al header `Authorization`.

Ejemplo:

```id="sec1"
Authorization: Bearer <token>
```

Esto permite que el backend valide la identidad del usuario.

---

### Cifrado de información sensible

Los datos sensibles almacenados en el navegador se cifran utilizando:

```id="sec2"
crypto-js
```

Antes de guardar información sensible:

1. Se encripta usando una clave definida en variables de entorno.
2. Se almacena en localForage.

Cuando la aplicación necesita el dato:

1. Se recupera
2. Se desencripta
3. Se utiliza dentro de la aplicación

---

### Protección de rutas

El acceso a páginas protegidas está controlado mediante **Route Guards**.

Estos componentes validan:

- existencia del token
- estado de autenticación
- permisos de acceso

Si la validación falla, el usuario es redirigido automáticamente.

---

### Seguridad en almacenamiento

Los tokens no se almacenan directamente en:

```id="sec3"
localStorage
sessionStorage
```

En su lugar se utiliza:

```id="sec4"
localForage
```

que internamente utiliza **IndexedDB**, ofreciendo:

- almacenamiento asincrónico
- mayor capacidad
- mejor seguridad

---

## 18. Project Philosophy

Este template fue creado con el objetivo de servir como **base sólida para aplicaciones empresariales modernas**.

Muchos proyectos frontend comienzan con una arquitectura simple, pero cuando el proyecto crece aparecen problemas como:

- desorganización del código
- manejo complejo del estado
- problemas con variables de entorno
- dificultades en despliegues containerizados
- lógica de autenticación duplicada

Este template busca resolver estos problemas desde el inicio.

---

### Principios del proyecto

El diseño del template se basa en varios principios fundamentales.

---

#### Escalabilidad

La arquitectura basada en **features** permite que el proyecto crezca sin perder organización.

Cada módulo puede evolucionar de forma independiente.

---

#### Separación de responsabilidades

El código está dividido claramente entre:

```id="phil1"
features
shared
store
styles
routes
```

Esto permite mantener un código limpio y fácil de mantener.

---

#### Reutilización

Las funcionalidades compartidas se centralizan dentro de:

```id="phil2"
shared
```

Esto evita duplicación de código y facilita la reutilización entre módulos.

---

#### Preparado para producción

El proyecto está diseñado pensando en entornos empresariales que utilizan:

- Docker
- CI/CD
- infraestructura cloud

Por esta razón se implementa un sistema de **runtime configuration** para manejar variables de entorno dinámicas.

---

#### Seguridad

La arquitectura incluye desde el inicio:

- autenticación empresarial
- protección de rutas
- almacenamiento cifrado
- interceptores HTTP

---

### Objetivo final

El objetivo de este template es proporcionar una base que permita a los equipos de desarrollo enfocarse en **la lógica del negocio**, sin tener que reconstruir una arquitectura compleja en cada nuevo proyecto.

## 19. When to Use This Template

Este template está diseñado principalmente para **aplicaciones empresariales modernas** que requieren una arquitectura robusta desde el inicio.

No está pensado para proyectos pequeños o prototipos simples, sino para sistemas que pueden **crecer rápidamente en complejidad y escala**.

---

### Casos de uso ideales

Este template es una buena opción cuando el proyecto necesita:

- autenticación corporativa (Azure AD, SSO, etc.)
- arquitectura escalable basada en módulos
- manejo avanzado de estado
- integración con APIs complejas
- despliegue en contenedores
- integración con pipelines CI/CD
- aplicaciones con múltiples dashboards o paneles administrativos

Ejemplos de aplicaciones donde este template funciona muy bien:

```id="usecases1"
- dashboards empresariales
- sistemas administrativos internos
- plataformas SaaS
- paneles de control para microservicios
- aplicaciones corporativas con autenticación SSO
```

---

### Cuándo NO usar este template

Este template puede ser excesivo para proyectos muy simples como:

```id="usecases2"
- landing pages
- sitios informativos
- prototipos rápidos
- aplicaciones pequeñas sin autenticación
```

En esos casos una aplicación **React SPA simple** puede ser suficiente.

---

### Filosofía de uso

La idea detrás de este proyecto es proporcionar una base que permita que un sistema:

```id="usecases3"
empiece pequeño
pero pueda escalar sin necesidad de reescribir la arquitectura
```

Esto reduce significativamente la deuda técnica a largo plazo.

---

## Autor

Configurado y desarrollado por:

**Héctor B**

Este template fue construido con el objetivo de servir como una **base sólida para proyectos frontend empresariales**, integrando buenas prácticas de arquitectura, seguridad y escalabilidad desde el inicio.

---
