// config/auth0.js
const axios = require('axios');

class Auth0ManagementAPI {
    constructor() {
        this.domain = process.env.AUTH0_DOMAIN;
        this.clientId = process.env.AUTH0_MANAGEMENT_CLIENT_ID;
        this.clientSecret = process.env.AUTH0_MANAGEMENT_CLIENT_SECRET;
        this.audience = `https://${this.domain}/api/v2/`;
    }

    async getAccessToken() {
        try {
            console.log('🔑 Obteniendo token de acceso para Management API...');
            const response = await axios.post(`https://${this.domain}/oauth/token`, {
                client_id: this.clientId,
                client_secret: this.clientSecret,
                audience: this.audience,
                grant_type: 'client_credentials'
            });
            console.log('✅ Token obtenido exitosamente');
            return response.data.access_token;
        } catch (error) {
            console.error('❌ Error obteniendo token de acceso:', error.response?.data || error.message);
            throw error;
        }
    }

    async updateUserMetadata(userId, userMetadata) {
        try {
            console.log('📝 Actualizando metadata del usuario:', userId);
            const token = await this.getAccessToken();
            const response = await axios.patch(
                `https://${this.domain}/api/v2/users/${userId}`,
                {
                    user_metadata: userMetadata
                },
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );
            console.log('✅ Metadata actualizada exitosamente');
            return response.data;
        } catch (error) {
            console.error('❌ Error actualizando metadata del usuario:', error.response?.data || error.message);
            throw error;
        }
    }

    async getUser(userId) {
        try {
            console.log('👤 Obteniendo datos del usuario:', userId);
            const token = await this.getAccessToken();
            const response = await axios.get(
                `https://${this.domain}/api/v2/users/${userId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );
            console.log('✅ Datos del usuario obtenidos exitosamente');
            return response.data;
        } catch (error) {
            console.error('❌ Error obteniendo usuario:', error.response?.data || error.message);
            throw error;
        }
    }
}

module.exports = new Auth0ManagementAPI();
