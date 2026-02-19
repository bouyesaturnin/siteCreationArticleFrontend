import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  // États du formulaire
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  
  // États de gestion
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // 1. Charger les données existantes au montage du composant
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.get(`posts/${id}/`);
        setTitle(response.data.title);
        setContent(response.data.content);
        setLoading(false);
      } catch (err) {
        console.error("Erreur lors de la récupération :", err);
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  // 2. Envoyer les modifications (Version optimisée JSON / FormData)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);

    try {
      const textData = { title, content };

      if (image) {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('content', content);
        formData.append('image', image);

        await api.patch(`posts/${id}/`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await api.patch(`posts/${id}/`, textData);
      }

      alert("Article mis à jour avec succès ! ✨");
      
      // ✅ CORRECTION ICI : "/post/" au lieu de "/posts/" pour matcher App.js
      navigate(`/post/${id}`); 

    } catch (err) {
      // ... reste du catch
      // Gestion spécifique de l'erreur 403 (Permission)
      if (err.response?.status === 403) {
        alert("Erreur 403 : Django refuse la modification. Vérifie que tu es bien l'auteur (ID match) ou essaie sans changer l'image.");
      } else {
        alert("Erreur lors de la mise à jour. Vérifie ta connexion.");
      }
      setUpdating(false);
    }
  };

  if (loading) return <div className="mt-10 text-xl font-semibold text-center">Chargement de l'article... ⏳</div>;

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl p-8 mx-auto mt-10 bg-white border border-gray-100 shadow-xl rounded-2xl">
      <h2 className="mb-8 text-3xl font-black text-center text-gray-800">✏️ Modifier l'article</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block mb-2 text-sm font-bold text-gray-700">Titre de l'article</label>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 transition-all border border-gray-200 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
            required
            placeholder="Entrez le titre..."
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-bold text-gray-700">Contenu</label>
          <textarea 
            rows="8"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-4 py-3 transition-all border border-gray-200 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
            required
            placeholder="Écrivez votre contenu ici..."
          ></textarea>
        </div>

        <div>
          <label className="block mb-2 text-sm font-bold text-gray-700">Changer l'image (Optionnel)</label>
          <input 
            type="file" 
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full text-sm text-gray-500 transition-all cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <p className="mt-2 text-xs text-gray-400">Laissez vide pour conserver l'image actuelle.</p>
        </div>

        <div className="pt-4">
          <button 
            type="submit" 
            disabled={updating}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 ${
              updating ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {updating ? 'Enregistrement en cours... ⏳' : 'Enregistrer les modifications ✅'}
          </button>
          
          <button 
            type="button"
            onClick={() => navigate(-1)}
            className="w-full py-2 mt-3 text-sm font-medium text-gray-500 transition-colors hover:text-gray-700"
          >
            Annuler et revenir en arrière
          </button>
        </div>
      </div>
    </form>
  );
}

export default EditPost;