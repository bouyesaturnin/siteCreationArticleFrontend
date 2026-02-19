import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; // 1. On importe le Provider
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import Navbar from './components/Navbar';
import PostForm from './components/PostForm';
import EditPost from './components/EditPost';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';

function App() {
 return (
    <Router> {/* 1. Le Router est maintenant le parent principal */}
      <AuthProvider> {/* 2. Le AuthProvider est à l'intérieur du Router */}
        <Navbar />
        <div className="min-h-screen bg-gray-100 p-8">
          {/* ... reste de ton code ... */}
          <Routes>
            <Route path="/" element={<PostList />} />
            <Route path="/post/:id" element={<PostDetail />} />
            <Route path="/add" element={<PostForm />} />
            <Route path="/edit/:id" element={<EditPost />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;