// routes/user.js
const express = require('express');
const auth0API = require('../config/auth0');
const router = express.Router();

// Ruta para obtener datos del usuario
router.get('/user-data', async (req, res) => {
    try {
        if (!req.oidc.isAuthenticated()) {
            return res.status(401).json({ error: 'No autenticado' });
        }

        const userId = req.oidc.user.sub;
        console.log('🔍 Solicitando datos del usuario:', userId);
        
        const userData = await auth0API.getUser(userId);
        res.json(userData);
    } catch (error) {
        console.error('❌ Error al obtener datos del usuario:', error);
        res.status(500).json({ 
            error: 'Error interno del servidor',
            details: error.response?.data?.message || error.message
        });
    }
});

// Ruta para actualizar datos del usuario
router.post('/update-profile', async (req, res) => {
    try {
        if (!req.oidc.isAuthenticated()) {
            return res.status(401).json({ error: 'No autenticado' });
        }

        const userId = req.oidc.user.sub;
        const { documentType, documentNumber, address, phone } = req.body;

        // Validar datos requeridos
        if (!documentType || !documentNumber || !address || !phone) {
            return res.status(400).json({
                success: false,
                error: 'Todos los campos son requeridos'
            });
        }

        const userMetadata = {
            documentType,
            documentNumber,
            address,
            phone,
            lastUpdated: new Date().toISOString()
        };

        console.log('💾 Actualizando perfil del usuario:', userId);
        console.log('📋 Datos a actualizar:', userMetadata);

        const updatedUser = await auth0API.updateUserMetadata(userId, userMetadata);
        
        // Verificar que la actualización fue exitosa
        console.log('✅ Usuario actualizado en Auth0:', {
            userId: updatedUser.user_id,
            userMetadata: updatedUser.user_metadata,
            updatedAt: updatedUser.updated_at
        });

        // Obtener datos actualizados para verificar
        const verifyUser = await auth0API.getUser(userId);
        console.log('🔍 Verificación - Datos actuales en Auth0:', verifyUser.user_metadata);
        
        res.json({ 
            success: true, 
            user: updatedUser,
            verifiedData: verifyUser.user_metadata,
            message: 'Datos actualizados exitosamente en Auth0'
        });
    } catch (error) {
        console.error('❌ Error al actualizar perfil:', error);
        res.status(500).json({ 
            success: false, 
            error: error.response?.data?.message || 'Error interno del servidor',
            details: error.message
        });
    }
});

module.exports = router;
