import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // 1. Validation de la longueur
    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères. 🔑");
      return;
    }

    // 2. Validation de la correspondance
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas. ❌");
      return;
    }

    setIsLoading(true);

    try {
      await api.post('register/', { username, email, password });
      alert("Compte créé avec succès ! 🎉");
      navigate('/login');
    } catch (err) {
      const serverError = err.response?.data;
      setError(typeof serverError === 'object' 
        ? Object.values(serverError).flat().join(' ') 
        : "Une erreur est survenue lors de l'inscription.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md mt-10 border border-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Créer un compte 📝</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border-l-4 border-red-500 text-red-700 text-sm rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Champ Utilisateur */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Nom d'utilisateur</label>
          <input 
            type="text" 
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-green-500 outline-none transition-all"
            placeholder="Ex: jean_dupont"
            value={username}
            onChange={(e) => setUsername(e.target.value)} 
            required
            disabled={isLoading}
          />
        </div>

        {/* Champ Email */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input 
            type="email" 
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-green-500 outline-none transition-all"
            placeholder="exemple@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
            required
            disabled={isLoading}
          />
        </div>

        {/* Champ Mot de passe */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Mot de passe</label>
          <input 
            type="password" 
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-green-500 outline-none transition-all"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        {/* Champ Confirmation (Replacé au bon endroit) */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Confirmer le mot de passe</label>
          <input 
            type="password" 
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-green-500 outline-none transition-all"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        {/* Bouton de validation */}
        <button 
          type="submit" 
          disabled={isLoading}
          className={`w-full py-3 rounded-md font-bold text-white transition-all shadow-lg mt-4 ${
            isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 active:transform active:scale-95'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-3 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
              Inscription...
            </span>
          ) : "S'inscrire"}
        </button>
      </form>

      <p className="mt-6 text-center text-gray-600">
        Déjà un compte ? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Se connecter</Link>
      </p>
    </div>
  );
}

export default Register;