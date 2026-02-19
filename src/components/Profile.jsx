import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. L'import
import api from '../services/api'; // Ton instance avec l'intercepteur

function Profile() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // 2. L'initialisation

  // États pour la modification
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: ''
  });
  const [updateLoading, setUpdateLoading] = useState(false);

  // 1. CHARGEMENT DES DONNÉES (GET)
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('profile/');
        setUserData(response.data);
        // On initialise le formulaire avec les données reçues
        setFormData({
          first_name: response.data.first_name || '',
          last_name: response.data.last_name || '',
          email: response.data.email || ''
        });
      } catch (err) {
        setError("Impossible de charger les informations du profil.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // 2. GESTION DES CHANGEMENTS DANS LE FORMULAIRE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 3. SAUVEGARDE DES MODIFICATIONS (PATCH)
  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    try {
      // On envoie les modifications au backend Django
      const response = await api.patch('profile/', formData);
      setUserData(response.data); // On met à jour l'affichage avec les nouvelles données
      setIsEditing(false); // On ferme le mode édition
      alert("Profil mis à jour avec succès ! ✅");
      // 👇 REDIRECTION VERS L'ACCUEIL
      alert("Profil mis à jour !");
      setTimeout(() => {
      navigate('/');
      }, 1000); // Redirige après 1 seconde
    } catch (err) {
      console.error("Erreur lors de la mise à jour :", err.response?.data);
      alert("Erreur lors de la modification du profil.");
    } finally {
      setUpdateLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center mt-10 text-red-500 font-semibold">{error}</div>;
  }

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      {/* En-tête décoratif */}
      <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
      
      <div className="px-8 pb-8">
        {/* Avatar */}
        <div className="relative">
          <div className="absolute -top-12 left-0 bg-blue-100 border-4 border-white rounded-full h-24 w-24 flex items-center justify-center text-3xl font-bold text-blue-600 shadow-md">
            {userData?.username?.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800">{userData?.username}</h2>
          <p className="text-gray-500 text-sm">
            Membre depuis le {new Date(userData?.date_joined).toLocaleDateString()}
          </p>
        </div>

        {isEditing ? (
          /* FORMULAIRE D'ÉDITION */
          <form onSubmit={handleUpdate} className="mt-8 space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase">Prénom</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase">Nom</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={updateLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition duration-300 disabled:opacity-50"
              >
                {updateLoading ? "Enregistrement..." : "Sauvegarder"}
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-3 rounded-xl transition duration-300"
              >
                Annuler
              </button>
            </div>
          </form>
        ) : (
          /* AFFICHAGE DES DONNÉES */
          <div className="mt-8 space-y-4">
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-xl mr-4">📧</span>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold">Email</p>
                <p className="text-gray-700">{userData?.email || "Non renseigné"}</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-xl mr-4">👤</span>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold">Nom complet</p>
                <p className="text-gray-700">
                  {userData?.first_name} {userData?.last_name || ""}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              className="w-full mt-8 bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 rounded-xl transition duration-300"
            >
              Modifier le profil
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;