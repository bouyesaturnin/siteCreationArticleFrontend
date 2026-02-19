import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

// 1. COMPOSANT SKELETON (Pour l'effet de chargement)
const PostSkeleton = () => (
  <div className="flex flex-col overflow-hidden bg-gray-100 rounded-xl animate-pulse">
    <div className="w-full h-48 bg-gray-200"></div>
    <div className="p-6 space-y-4">
      <div className="w-3/4 h-6 bg-gray-200 rounded"></div>
      <div className="w-1/2 h-4 bg-gray-200 rounded"></div>
      <div className="w-1/4 h-4 mt-4 bg-gray-300 rounded"></div>
    </div>
  </div>
);

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // États pour la pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        // On combine recherche ET page dans l'URL
        const response = await api.get(`posts/?search=${searchTerm}&page=${currentPage}`);
        
        // Données paginées de Django
        setPosts(response.data.results || []);
        setTotalPages(Math.ceil(response.data.count / postsPerPage) || 1);
        setError(null);
      } catch (err) {
        console.error("Erreur lors de la récupération :", err);
        setError("Impossible de charger les articles.");
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchPosts();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, currentPage]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset à la page 1 lors d'une recherche
  };

  return (
    <div className="max-w-6xl px-4 py-8 mx-auto">
      
      {/* 1. BARRE DE RECHERCHE */}
      <div className="relative max-w-md mx-auto mb-10">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">🔍</span>
        <input
          type="text"
          placeholder="Rechercher un titre ou un contenu..."
          className="w-full py-3 pl-10 pr-4 transition bg-white border border-gray-200 shadow-sm outline-none rounded-2xl focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      {/* 2. GESTION DES ERREURS */}
      {error && (
        <div className="p-4 mb-8 text-center text-red-700 bg-red-100 border border-red-200 rounded-xl">
          {error}
        </div>
      )}

      {/* 3. LISTE DES ARTICLES OU SKELETONS */}
      {loading ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(postsPerPage)].map((_, index) => (
            <PostSkeleton key={index} />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="mt-20 italic text-center text-gray-500">
          Aucun article trouvé pour cette recherche. ✍️
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map(post => (
              <div key={post.id} className="flex flex-col overflow-hidden transition-all duration-300 bg-white shadow-md rounded-xl hover:shadow-2xl hover:-translate-y-1">
                <div className="h-48 overflow-hidden bg-gray-200">
                  {post.image ? (
                    <img src={post.image} alt={post.title} className="object-cover w-full h-full" />
                  ) : (
                    <div className="flex items-center justify-center h-full italic text-gray-400">Pas d'image</div>
                  )}
                </div>
                <div className="flex-grow p-6">
                  <h2 className="mb-2 text-xl font-bold text-gray-800 line-clamp-2">{post.title}</h2>
                  <p className="mb-4 text-xs text-gray-400">
                    Publié le {new Date(post.created_at).toLocaleDateString()}
                  </p>
                  <Link to={`/post/${post.id}`} className="font-bold text-blue-500 transition-colors hover:text-blue-700">
                    Lire la suite →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* 4. CONTRÔLES DE PAGINATION */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-12">
              <button
                disabled={currentPage === 1}
                onClick={() => {
                   setCurrentPage(prev => prev - 1);
                   window.scrollTo(0, 0); // Retour en haut de page
                }}
                className="px-6 py-2 font-bold text-gray-700 transition bg-gray-100 rounded-xl disabled:opacity-30 hover:bg-gray-200"
              >
                Précédent
              </button>
              
              <span className="text-sm font-medium text-gray-500">
                Page <span className="font-bold text-blue-600">{currentPage}</span> sur {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => {
                   setCurrentPage(prev => prev + 1);
                   window.scrollTo(0, 0); // Retour en haut de page
                }}
                className="px-6 py-2 font-bold text-white transition bg-blue-600 rounded-xl disabled:opacity-30 hover:bg-blue-700"
              >
                Suivant
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default PostList;