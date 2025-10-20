// app.js
const express = require('express');
const { auth } = require('express-openid-connect');
const session = require('express-session');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Configuración de sesión
app.use(session({
  secret: process.env.AUTH0_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Cambiar a true en producción con HTTPS
}));

// Configuración de Auth0
app.use(auth({
  authRequired: false,
  auth0Logout: true,
  secret: process.env.AUTH0_SECRET,
  baseURL: process.env.AUTH0_BASE_URL,
  clientID: process.env.AUTH0_CLIENT_ID,
  issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
  clientSecret: process.env.AUTH0_CLIENT_SECRET,
  authorizationParams: {
    response_type: 'code',
    scope: 'openid profile email'
  }
}));

// Middleware para servir archivos estáticos
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configurar motor de vistas
app.set('view engine', 'ejs');
app.set('views', './views');

// Rutas
app.get('/', (req, res) => {
  if (req.oidc.isAuthenticated()) {
    res.render('dashboard', { user: req.oidc.user });
  } else {
    res.render('index');
  }
});

app.get('/profile', (req, res) => {
  if (req.oidc.isAuthenticated()) {
    res.render('profile', { user: req.oidc.user });
  } else {
    res.redirect('/');
  }
});

app.get('/validation', (req, res) => {
  if (req.oidc.isAuthenticated()) {
    res.render('validation', { user: req.oidc.user });
  } else {
    res.redirect('/');
  }
});

// Importar y usar rutas de usuario
const userRoutes = require('./routes/user');
app.use('/api', userRoutes);

app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  console.log(`📱 Aplicación lista para usar`);
});
