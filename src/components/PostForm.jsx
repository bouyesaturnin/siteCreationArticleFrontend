import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function PostForm() {
  // États pour les champs
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  
  // États pour le statut de l'envoi
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // On commence le chargement
    setError(null);   // On réinitialise l'erreur

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (image) formData.append('image', image);

    try {
      await api.post('posts/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/'); 
    } catch (err) {
      console.error("Erreur lors de l'envoi :", err);
      setError("Impossible de publier l'article. Vérifiez votre connexion.");
    } finally {
      setLoading(false); // On arrête le chargement quoi qu'il arrive
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl mt-10 border border-gray-100">
      <h2 className="text-3xl font-black text-gray-800 mb-8 text-center">📝 Créer un article</h2>
      
      {/* Affichage de l'erreur si elle existe */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Titre de l'article</label>
          <input 
            type="text" 
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-300"
            placeholder="Ex: Mon premier voyage en Django"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Contenu</label>
          <textarea 
            required
            rows="6"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-300"
            placeholder="Raconte ton histoire ici..."
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Image de couverture</label>
          <input 
            type="file" 
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
          />
        </div>

        <button 
          type="submit" 
          disabled={loading} // Désactivé pendant l'envoi
          className={`w-full font-bold py-4 rounded-xl transition-all shadow-lg ${
            loading 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-[1.01] shadow-blue-200'
          }`}
        >
          {loading ? 'Publication en cours... ⏳' : "Publier l'article 🚀"}
        </button>
      </div>
    </form>
  );
}

export default PostForm;