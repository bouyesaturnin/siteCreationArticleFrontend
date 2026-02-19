import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom'; // Ajout de Link et useNavigate
import api from '../services/api';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate(); // Indispensable pour la suppression

  const [post, setPost] = useState(null);
  const [commentContent, setCommentContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // 1. Charger l'article
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.get(`posts/${id}/`);
        setPost(response.data);
      } catch (err) {
        console.error("Erreur chargement article", err);
      }
    };
    fetchPost();
  }, [id]);

  // 2. Fonctions d'action
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentContent.trim()) return;
    setSubmitting(true);
    try {
      const response = await api.post('/comments/', {
        post: id,
        content: commentContent
      });
      setPost({
        ...post,
        comments: [...post.comments, response.data]
      });
      setCommentContent('');
    } catch (err) {
      alert("Erreur lors de l'envoi du commentaire.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Supprimer cet article ?")) {
      try {
        await api.delete(`posts/${id}/`);
        navigate('/');
      } catch (err) {
        alert("Erreur lors de la suppression.");
      }
    }
  };

  // 🛡️ ÉTAPE CRUCIALE : Si le post n'est pas encore là, on s'arrête ICI.
  // Tout ce qui est en dessous de cette ligne ne s'exécutera QUE quand 'post' existera.
  if (!post) return <div className="mt-10 text-center">Chargement... ⏳</div>;

  // 3. Calculs des permissions (Maintenant post n'est plus null !)
  const userJson = localStorage.getItem('user_info');
  const currentUser = userJson ? JSON.parse(userJson) : null;
  
  const myName = currentUser?.username;
  const authorName = post.author_name || post.author?.username;
  const authorId = post.author?.id || post.author;

  const isOwner = (myName && authorName && myName.toLowerCase() === authorName.toLowerCase()) ||
                  (currentUser?.id && authorId && String(currentUser.id) === String(authorId));

  return (
    <div className="max-w-3xl p-6 mx-auto mt-10 bg-white shadow-lg rounded-2xl">
      
      {/* --- Section Boutons de modification --- */}
      {isOwner && (
        <div className="flex justify-end gap-2 mb-4">
          <Link to={`/edit/${id}`} className="px-4 py-2 text-sm font-bold rounded-lg text-amber-600 bg-amber-50">
            Modifier ✏️
          </Link>
          <button onClick={handleDelete} className="px-4 py-2 text-sm font-bold text-red-600 rounded-lg bg-red-50">
            Supprimer 🗑️
          </button>
        </div>
      )}

      {/* --- Section Article --- */}
      {post.image && <img src={post.image} alt={post.title} className="w-full mb-6 rounded-xl" />}
      <h1 className="mb-2 text-4xl font-bold">{post.title}</h1>
      <p className="mb-6 text-sm font-medium text-blue-600">Par {authorName || "Anonyme"}</p>
      <p className="mb-10 leading-relaxed text-gray-700 whitespace-pre-wrap">{post.content}</p>

      <hr className="mb-10 border-gray-100" />

      {/* --- Section Commentaires --- */}
      <h3 className="mb-6 text-2xl font-bold text-gray-800">
        Commentaires ({post.comments?.length || 0})
      </h3>

      <form onSubmit={handleCommentSubmit} className="mb-10">
        <textarea
          rows="3"
          className="w-full p-4 border border-gray-200 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
          placeholder="Qu'en pensez-vous ?"
          value={commentContent}
          onChange={(e) => setCommentContent(e.target.value)}
        />
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-2 mt-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? "Envoi..." : "Publier le commentaire"}
        </button>
      </form>

      <div className="space-y-6">
        {[...(post.comments || [])].reverse().map((comment) => (
          <div key={comment.id} className="flex flex-col p-4 border border-gray-100 bg-gray-50 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-blue-600">{comment.author_username}</span>
              <span className="text-xs text-gray-400">
                {new Date(comment.created_at).toLocaleDateString()}
              </span>
            </div>
            <p className="text-gray-700">{comment.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PostDetail;