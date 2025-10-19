# Documentación Técnica - Taller Auth0 ITM
## Aplicaciones y Servicios Web - Código: 580202009

---

## 📋 Información del Proyecto

- **Asignatura**: Aplicaciones y Servicios Web
- **Código**: 580202009
- **Institución**: Instituto Tecnológico Metropolitano (ITM)
- **Estudiante**: Manuel Cristobal Moreno Lizcano
- **Fecha**: 19/10/2025
- **Repositorio**: [https://github.com/ManuelCris29/portal_user.git](https://github.com/ManuelCris29/portal_user.git)

---

## 🎯 Objetivos del Taller

1. **Configurar formulario de logueo de Auth0** en aplicación local
2. **Modificar Universal Login** con logo e imágenes del ITM
3. **Crear espacio para modificar datos del usuario** con formulario funcional
4. **Consumir API de Auth0** para guardar datos en user_metadata
5. **Documentar y versionar** el desarrollo en GitHub

---

## 🏗️ Arquitectura del Sistema

### **Frontend (Cliente)**
- **Página de Inicio**: Diseño profesional con imagen de fondo del ITM
- **Dashboard**: Panel principal para usuarios autenticados
- **Formulario de Perfil**: Edición de datos personales del usuario

### **Backend (Servidor)**
- **Servidor Express**: Manejo de rutas y middleware
- **Autenticación Auth0**: Integración con OAuth2/OpenID Connect
- **Management API**: Actualización de datos de usuario

### **Servicios Externos**
- **Auth0 Universal Login**: Formulario de autenticación personalizado
- **Auth0 Management API**: Gestión de usuarios y metadata
- **GitHub**: Control de versiones y hosting de imágenes

---

## 🛠️ Tecnologías Implementadas

### **Backend**
- **Node.js**: Runtime de JavaScript
- **Express.js**: Framework web
- **express-openid-connect**: Middleware de Auth0
- **express-session**: Gestión de sesiones
- **axios**: Cliente HTTP para APIs
- **dotenv**: Gestión de variables de entorno

### **Frontend**
- **EJS**: Motor de plantillas
- **Bootstrap 5**: Framework CSS
- **CSS3**: Estilos personalizados con variables
- **JavaScript**: Interactividad del cliente
- **Font Awesome**: Iconografía

### **Servicios**
- **Auth0**: Plataforma de autenticación
- **GitHub**: Control de versiones
- **Google Fonts**: Tipografía (Inter)

---

## 📁 Estructura del Proyecto

```
taller-auth0-itm/
├── app.js                 # Servidor principal
├── package.json           # Dependencias y scripts
├── .env                   # Variables de entorno (no incluido en Git)
├── .gitignore            # Archivos ignorados por Git
├── config/
│   └── auth0.js          # Configuración de Auth0 Management API
├── routes/
│   └── user.js           # Rutas para gestión de usuario
├── views/
│   ├── index.ejs         # Página de inicio
│   ├── dashboard.ejs     # Dashboard del usuario
│   └── profile.ejs       # Formulario de perfil
├── public/
│   ├── Logo-ITM-01.png   # Logo del ITM
│   ├── itm morado.png    # Imagen morada ITM
│   └── itm-images.jpg    # Imagen de fondo del campus
├── DIAGRAMA_FLUJO.md     # Diagrama de flujo del proceso
└── DOCUMENTACION_TALLER.md # Esta documentación
```

---

## 🔧 Configuración Implementada

### **1. Configuración de Auth0**

#### **Aplicación Web**
- **Tipo**: Regular Web Application
- **Nombre**: "Taller ITM Auth0"
- **URLs configuradas**:
  - Callback: `http://localhost:3000/callback`
  - Logout: `http://localhost:3000`
  - Web Origins: `http://localhost:3000`

#### **Management API**
- **Scopes autorizados**:
  - `read:users` - Lectura de datos de usuario
  - `update:users` - Actualización de datos de usuario

### **2. Variables de Entorno**

```env
AUTH0_DOMAIN=dev-wbxlsuzzxojxo650.us.auth0.com
AUTH0_CLIENT_ID=FMq5SOGMeZ72Xv2heUlFySf3x1kX0E4q
AUTH0_CLIENT_SECRET=[CLIENT_SECRET]
AUTH0_BASE_URL=http://localhost:3000
AUTH0_ISSUER_BASE_URL=https://dev-wbxlsuzzxojxo650.us.auth0.com
AUTH0_SECRET=[SECRET_SESSION]
AUTH0_MANAGEMENT_CLIENT_ID=[SAME_AS_CLIENT_ID]
AUTH0_MANAGEMENT_CLIENT_SECRET=[SAME_AS_CLIENT_SECRET]
PORT=3000
```

---

## 🎨 Diseño y UX/UI

### **Página de Inicio**
- **Fondo**: Imagen del campus del ITM
- **Diseño**: Layout de dos columnas con grid
- **Tipografía**: Fuente Inter con jerarquía visual
- **Efectos**: Glassmorphism, gradientes, animaciones
- **Responsive**: Adaptable a dispositivos móviles

### **Universal Login Personalizado**
- **Logo**: Logo del ITM integrado
- **Colores**: Paleta corporativa del ITM
- **Efectos**: Glassmorphism y animaciones suaves
- **Accesibilidad**: Contraste optimizado y navegación por teclado

### **Formulario de Perfil**
- **Campos**: Tipo de documento, número, dirección, teléfono
- **Validación**: Campos requeridos y formato
- **UX**: Prellenado automático desde user_metadata
- **Feedback**: Mensajes de éxito y error

---

## 🔄 Flujo de Funcionamiento

### **1. Autenticación**
1. Usuario accede a `http://localhost:3000`
2. Si no está autenticado, ve la página de inicio
3. Hace clic en "Iniciar Sesión"
4. Es redirigido al Universal Login de Auth0
5. Ingresa credenciales en el formulario personalizado
6. Auth0 valida las credenciales
7. Redirección de vuelta con código de autorización
8. Intercambio de código por token de acceso
9. Usuario autenticado ve el dashboard

### **2. Gestión de Datos**
1. Usuario hace clic en "Editar Perfil"
2. Se cargan datos actuales desde user_metadata
3. Formulario se prellena con datos existentes
4. Usuario modifica los campos deseados
5. Al enviar, se valida la información
6. Se obtiene token de Management API
7. Se actualiza user_metadata en Auth0
8. Se confirma la actualización exitosa

---

## 📊 Funcionalidades Implementadas

### ✅ **Completadas**
- [x] Configuración inicial del proyecto Node.js
- [x] Integración completa con Auth0
- [x] Formulario de login local funcional
- [x] Diseño UX/UI profesional con imagen de fondo ITM
- [x] Formulario de modificación de datos de usuario
- [x] Integración con Management API de Auth0
- [x] Almacenamiento en user_metadata
- [x] Páginas: index, dashboard, profile
- [x] Estilos modernos con Bootstrap y CSS personalizado
- [x] Responsive design para móviles
- [x] Universal Login personalizado con logo ITM
- [x] Proyecto versionado en GitHub
- [x] Documentación técnica completa

### 🎯 **Características Técnicas**
- **Seguridad**: Autenticación OAuth2/OpenID Connect
- **Performance**: Lazy loading y optimizaciones CSS
- **Accesibilidad**: Contraste WCAG y navegación por teclado
- **Responsive**: Mobile-first design
- **Mantenibilidad**: Código modular y documentado

---

## 🚀 Instrucciones de Instalación

### **Prerrequisitos**
- Node.js (versión 16 o superior)
- npm o yarn
- Cuenta de Auth0 (gratuita)
- Git

### **Pasos de Instalación**
1. **Clonar repositorio**:
   ```bash
   git clone https://github.com/ManuelCris29/portal_user.git
   cd portal_user
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**:
   ```bash
   cp env.mensaje .env
   # Editar .env con tus credenciales de Auth0
   ```

4. **Iniciar servidor**:
   ```bash
   npm start
   ```

5. **Acceder a la aplicación**:
   ```
   http://localhost:3000
   ```

---

## 📸 Evidencias del Desarrollo

### **Capturas de Pantalla Requeridas**
1. ✅ **Formulario de logueo integrado** - Página de inicio local
2. ✅ **Universal Login personalizado** - Con logo y diseño ITM
3. ✅ **Formulario de modificación de datos** - Funcionando localmente
4. ✅ **Código de actualización** - Management API implementada

### **Repositorio GitHub**
- **URL**: [https://github.com/ManuelCris29/portal_user.git](https://github.com/ManuelCris29/portal_user.git)
- **Commits**: Historial completo del desarrollo
- **Archivos**: Código fuente y documentación

---

## 🎓 Aprendizajes Adquiridos

### **Técnicos**
- Integración completa con Auth0
- Desarrollo de APIs con Node.js/Express
- Diseño UX/UI profesional
- Gestión de autenticación OAuth2
- Uso de Management APIs
- Control de versiones con Git

### **Prácticos**
- Configuración de entornos de desarrollo
- Implementación de seguridad en aplicaciones web
- Diseño responsive y accesible
- Documentación técnica profesional

---

## 📚 Bibliografía

1. **Auth0 Documentation**. (2024). *Auth0 Management API*. https://auth0.com/docs/api/management/v2
2. **Auth0 Documentation**. (2024). *Universal Login*. https://auth0.com/docs/authenticate/login/universal-login
3. **Express.js Documentation**. (2024). *Express Framework*. https://expressjs.com/
4. **Node.js Documentation**. (2024). *Node.js Runtime*. https://nodejs.org/docs/
5. **Bootstrap Documentation**. (2024). *Bootstrap CSS Framework*. https://getbootstrap.com/docs/
6. **EJS Documentation**. (2024). *Embedded JavaScript Templates*. https://ejs.co/

---

## 👨‍💻 Autor

**Estudiante**: Manuel Cristobal Moreno
**Programa**: Desarollo de Software
**Institución**: Instituto Tecnológico Metropolitano  
**Asignatura**: Aplicaciones y Servicios Web   

---


