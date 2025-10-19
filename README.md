# 🏛️ Taller Auth0 - ITM
## Sistema de Autenticación con Auth0

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-blue.svg)](https://expressjs.com/)
[![Auth0](https://img.shields.io/badge/Auth0-Universal%20Login-orange.svg)](https://auth0.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **Sistema de autenticación moderno y seguro para el Instituto Tecnológico Metropolitano (ITM)**

---

## 📋 Información del Proyecto

- **Asignatura**: Aplicaciones y Servicios Web
- **Código**: 580202009
- **Institución**: Instituto Tecnológico Metropolitano (ITM)
- **Estudiante**: Manuel Cristobal Moreno Lizcano
- **Programa**: Desarrollo de Software
- **Fecha**: 19/10/2025

---

## 🎯 Objetivos

Este proyecto implementa un sistema de autenticación completo utilizando Auth0, incluyendo:

- ✅ **Formulario de login local** integrado con Auth0
- ✅ **Universal Login personalizado** con identidad visual del ITM
- ✅ **Gestión de perfil de usuario** con formulario funcional
- ✅ **Almacenamiento en user_metadata** mediante Management API
- ✅ **Diseño UX/UI profesional** con imagen de fondo del campus
- ✅ **Documentación completa** y control de versiones

---

## 🚀 Características Principales

### 🔐 **Autenticación Segura**
- Integración completa con Auth0
- OAuth2/OpenID Connect
- Universal Login personalizado
- Gestión de sesiones segura

### 🎨 **Diseño Profesional**
- Imagen de fondo del campus ITM
- Diseño responsive (mobile-first)
- Efectos glassmorphism y animaciones
- Tipografía Inter con jerarquía visual

### 👤 **Gestión de Usuario**
- Formulario de edición de perfil
- Campos: tipo de documento, número, dirección, teléfono
- Prellenado automático desde user_metadata
- Validación de campos requeridos

### 🔧 **Tecnologías Modernas**
- Node.js + Express.js
- EJS como motor de plantillas
- Bootstrap 5 + CSS personalizado
- Auth0 Management API

---

## 🛠️ Tecnologías Utilizadas

### **Backend**
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **express-openid-connect** - Middleware de Auth0
- **express-session** - Gestión de sesiones
- **axios** - Cliente HTTP para APIs
- **dotenv** - Variables de entorno

### **Frontend**
- **EJS** - Motor de plantillas
- **Bootstrap 5** - Framework CSS
- **CSS3** - Estilos personalizados
- **JavaScript** - Interactividad
- **Font Awesome** - Iconografía

### **Servicios**
- **Auth0** - Plataforma de autenticación
- **GitHub** - Control de versiones
- **Google Fonts** - Tipografía

---

## 📁 Estructura del Proyecto

```
taller-auth0-itm/
├── 📄 app.js                 # Servidor principal
├── 📄 package.json           # Dependencias y scripts
├── 📄 .env                   # Variables de entorno (local)
├── 📄 .gitignore            # Archivos ignorados
├── 📁 config/
│   └── 📄 auth0.js          # Configuración Management API
├── 📁 routes/
│   └── 📄 user.js           # Rutas de gestión de usuario
├── 📁 views/
│   ├── 📄 index.ejs         # Página de inicio
│   ├── 📄 dashboard.ejs     # Dashboard del usuario
│   └── 📄 profile.ejs       # Formulario de perfil
├── 📁 public/
│   ├── 🖼️ Logo-ITM-01.png   # Logo del ITM
│   ├── 🖼️ itm morado.png    # Imagen morada ITM
│   └── 🖼️ itm-images.jpg    # Imagen de fondo del campus
└── 📄 README.md             # Documentación del proyecto
```

---

## 🚀 Instalación y Configuración

### **Prerrequisitos**
- Node.js (versión 16 o superior)
- npm o yarn
- Cuenta de Auth0 (gratuita)
- Git

### **1. Clonar el Repositorio**
```bash
git clone https://github.com/ManuelCris29/portal_user.git
cd portal_user
```

### **2. Instalar Dependencias**
```bash
npm install
```

### **3. Configurar Variables de Entorno**
```bash
# Crear archivo .env basado en el ejemplo
cp env.mensaje .env

# Editar .env con tus credenciales de Auth0
nano .env
```

**Variables requeridas:**
```env
AUTH0_DOMAIN=tu-dominio.auth0.com
AUTH0_CLIENT_ID=tu-client-id
AUTH0_CLIENT_SECRET=tu-client-secret
AUTH0_BASE_URL=http://localhost:3000
AUTH0_ISSUER_BASE_URL=https://tu-dominio.auth0.com
AUTH0_SECRET=tu-secreto-sesion
AUTH0_MANAGEMENT_CLIENT_ID=tu-management-client-id
AUTH0_MANAGEMENT_CLIENT_SECRET=tu-management-client-secret
PORT=3000
```

### **4. Configurar Auth0**

#### **Crear Aplicación**
1. Ve a [Auth0 Dashboard](https://manage.auth0.com)
2. **Applications** > **Create Application**
3. Tipo: **Regular Web Application**
4. Nombre: "Taller ITM Auth0"

#### **Configurar URLs**
- **Allowed Callback URLs**: `http://localhost:3000/callback`
- **Allowed Logout URLs**: `http://localhost:3000`
- **Allowed Web Origins**: `http://localhost:3000`

#### **Configurar Management API**
1. **Applications** > **APIs** > **Auth0 Management API**
2. **Machine to Machine Applications**
3. Autorizar tu aplicación
4. Seleccionar scopes: `read:users`, `update:users`

### **5. Iniciar el Servidor**
```bash
npm start
```

### **6. Acceder a la Aplicación**
```
http://localhost:3000
```

---

## 🎨 Personalización del Universal Login

### **Configurar Logo y Fondo**
1. Ve a **Branding** > **Universal Login** > **Login**
2. **Logo**: Usa la URL de GitHub:
   ```
   https://raw.githubusercontent.com/ManuelCris29/portal_user/main/public/Logo-ITM-01.png
   ```
3. **Background**: Usa la URL de GitHub:
   ```
   https://raw.githubusercontent.com/ManuelCris29/portal_user/main/public/itm-images.jpg
   ```

### **Personalizar Colores**
- **Primary Color**: `#1e40af` (azul ITM)
- **Background Color**: `#ffffff`
- **Text Color**: `#1f2937`

---

## 🔄 Flujo de Funcionamiento

```mermaid
graph TD
    A[Usuario accede a la app] --> B{¿Autenticado?}
    B -->|No| C[Página de inicio]
    B -->|Sí| D[Dashboard]
    C --> E[Login con Auth0]
    E --> F[Universal Login personalizado]
    F --> G[Validación de credenciales]
    G --> D
    D --> H[Editar perfil]
    H --> I[Formulario de datos]
    I --> J[Actualizar user_metadata]
    J --> K[Confirmación exitosa]
```

---


## 🧪 Pruebas

### **Probar Autenticación**
1. Accede a `http://localhost:3000`
2. Haz clic en "Iniciar Sesión"
3. Completa el formulario de Auth0
4. Verifica que aparezca el dashboard

### **Probar Gestión de Perfil**
1. Desde el dashboard, haz clic en "Editar Perfil"
2. Modifica los campos de datos personales
3. Guarda los cambios
4. Verifica que se actualicen en Auth0

---

## 👨‍💻 Autor

**Manuel Cristobal Moreno Lizcano**  
*Estudiante de Desarrollo de Software*  
*Instituto Tecnológico Metropolitano (ITM)*

- **GitHub**: [@ManuelCris29](https://github.com/ManuelCris29)
- **Asignatura**: Aplicaciones y Servicios Web
---



<div align="center">


[![ITM](https://raw.githubusercontent.com/ManuelCris29/portal_user/main/public/Logo-ITM-01.png)](https://www.itm.edu.co)

</div>
