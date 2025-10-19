# Diagrama de Flujo - Taller Auth0 ITM

## Proceso de Autenticación y Gestión de Usuario

```mermaid
graph TD
    A[Usuario accede a la aplicación] --> B{¿Está autenticado?}
    B -->|No| C[Mostrar página de inicio con diseño ITM]
    B -->|Sí| D[Mostrar dashboard del usuario]
    
    C --> E[Usuario hace clic en 'Iniciar Sesión']
    E --> F[Redirección a Auth0 Universal Login personalizado]
    F --> G[Usuario ingresa credenciales en formulario estilizado]
    G --> H[Auth0 valida credenciales]
    H --> I[Redirección a callback con código de autorización]
    I --> J[Intercambio de código por token de acceso]
    J --> K[Usuario autenticado - Mostrar dashboard]
    
    D --> L[Usuario hace clic en 'Editar Perfil']
    L --> M[Cargar datos actuales desde user_metadata]
    M --> N[Mostrar formulario con datos prellenados]
    N --> O[Usuario modifica datos personales]
    O --> P[Validar campos requeridos]
    P --> Q[Enviar datos al servidor Node.js]
    Q --> R[Obtener token de Management API]
    R --> S[Actualizar user_metadata en Auth0]
    S --> T[Confirmar actualización exitosa]
    T --> U[Mostrar mensaje de éxito]
    
    K --> V[Usuario puede navegar a perfil]
    V --> L
    
    W[Auth0 Management API] --> R
    X[Base de datos Auth0] --> S
    Y[user_metadata] --> M
    Y --> S
    
    style A fill:#e1f5fe
    style C fill:#f3e5f5
    style F fill:#fff3e0
    style K fill:#e8f5e8
    style S fill:#fff8e1
    style U fill:#e8f5e8
```

## Componentes del Sistema

### Frontend (Vistas EJS)
- **index.ejs**: Página de inicio con diseño profesional
- **dashboard.ejs**: Panel principal del usuario autenticado
- **profile.ejs**: Formulario de edición de datos personales

### Backend (Node.js + Express)
- **app.js**: Servidor principal con configuración Auth0
- **routes/user.js**: Endpoints para gestión de usuario
- **config/auth0.js**: Configuración de Management API

### Servicios Externos
- **Auth0 Universal Login**: Formulario de autenticación personalizado
- **Auth0 Management API**: Para actualizar user_metadata
- **GitHub**: Repositorio del proyecto

## Flujo de Datos

1. **Autenticación**: Usuario → Auth0 → Callback → Dashboard
2. **Gestión de Datos**: Formulario → Servidor → Management API → user_metadata
3. **Visualización**: user_metadata → Servidor → Frontend → Usuario

## Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **Autenticación**: Auth0
- **Frontend**: HTML, CSS, JavaScript, Bootstrap
- **Motor de vistas**: EJS
- **Gestión de sesiones**: express-session
- **API**: Auth0 Management API
- **Control de versiones**: Git, GitHub
