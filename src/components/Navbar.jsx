import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; 

function Navbar() {
  const { user, logout } = useContext(AuthContext); 
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-lg mb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="font-bold text-xl text-blue-600 tracking-tight">
              DjangoReact Blog 🚀
            </span>
          </Link>

          {/* Liens de navigation */}
          <div className="flex space-x-4">
            <Link to="/" className="py-2 px-3 text-gray-700 hover:text-blue-500 transition duration-300">
              Accueil
            </Link>

            {/* Affichage conditionnel selon l'état de connexion */}
            {user ? (
              <>
                <Link to="/profile" className="py-2 px-3 text-gray-700 hover:text-blue-500 transition duration-300">
                  Profile
                </Link>
                <Link to="/add" className="py-2 px-3 text-gray-700 hover:text-blue-500 transition duration-300">
                  Ajouter
                </Link>
                <button 
                  onClick={handleLogoutClick} 
                  className="py-2 px-3 text-red-500 font-semibold hover:text-red-700 transition duration-300"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/register" className="py-2 px-3 text-gray-700 hover:text-blue-500 transition duration-300">
                  S'inscrire
                </Link>
                <Link to="/login" className="py-2 px-3 text-blue-500 font-semibold hover:text-blue-700 transition duration-300">
                  Connexion
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;