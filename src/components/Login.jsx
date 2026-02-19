import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await api.post('token/', { username, password });
      
      // --- 🚀 NOUVELLE LOGIQUE DE STOCKAGE ---
      // On récupère les tokens
      const { access, refresh, user_id } = response.data; 

      // On crée l'objet utilisateur (ajusté selon ce que ton backend renvoie)
      // Si Django renvoie 'user_id', on l'utilise, sinon on essaie 'id'
      const userInfo = {
        id: user_id || response.data.id, 
        username: username
      };

      // On stocke manuellement pour être sûr que PostDetail y ait accès via localStorage
      localStorage.setItem('user_info', JSON.stringify(userInfo));
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);

      // On met à jour le contexte global
      login(response.data); 
      
      navigate('/');
    } catch (err) {
      setError("Identifiants incorrects ou problème de serveur. Réessaye !");
      console.error("Détails erreur:", err.response?.data);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md p-8 mx-auto mt-16 bg-white border border-gray-100 shadow-lg rounded-xl">
      <h2 className="mb-8 text-3xl font-extrabold text-center text-gray-800">Bon retour ! 👋</h2>
      
      {error && (
        <div className="flex items-center p-4 mb-6 text-sm text-red-700 border-l-4 border-red-500 rounded bg-red-50">
          <span className="mr-2">⚠️</span> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-2 font-medium text-gray-700">Nom d'utilisateur</label>
          <input 
            type="text" 
            className="w-full p-3 transition-all border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ton pseudo"
            value={username}
            onChange={(e) => setUsername(e.target.value)} 
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-700">Mot de passe</label>
          <input 
            type="password" 
            className="w-full p-3 transition-all border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className={`w-full py-3 rounded-lg font-bold text-white shadow-md transition-all active:scale-95 ${
            isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-3 border-2 border-white rounded-full animate-spin border-t-transparent" viewBox="0 0 24 24"></svg>
              Connexion en cours...
            </span>
          ) : "Se connecter"}
        </button>
      </form>

      <div className="pt-6 mt-8 text-center border-t border-gray-100">
        <p className="text-gray-600">
          Pas encore de compte ?{' '}
          <Link to="/register" className="font-semibold text-blue-600 hover:underline">
            Inscris-toi ici
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;