import axios from 'axios';

const api = axios.create({
  baseURL: 'https://site-articles.onrender.com/api/'
});

// 1. Intercepteur de REQUÊTE (on garde celui que tu as déjà)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 2. Intercepteur de RÉPONSE (la magie opère ici)
api.interceptors.response.use(
  (response) => response, // Si tout va bien, on ne fait rien
  async (error) => {
    const originalRequest = error.config;

    // Si erreur 401 et que ce n'est pas déjà une tentative de rafraîchissement
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        
        // On demande un nouveau access_token à Django
        const response = await axios.post('http://localhost:8000/api/token/refresh/', {
          refresh: refreshToken
        });

        const newAccessToken = response.data.access;

        // On enregistre le nouveau jeton
        localStorage.setItem('access_token', newAccessToken);

        // On met à jour l'en-tête de la requête qui avait échoué
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // On relance la requête initiale avec le nouveau jeton ! 🔄
        return api(originalRequest);
      } catch (refreshError) {
        // Si même le refresh échoue (ex: refresh_token expiré)
        console.error("Session expirée, déconnexion...");
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;