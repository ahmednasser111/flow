import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { PostsProvider } from './context/PostsContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './components/Home';
import PostList from './components/posts/PostList';
import PostDetail from './components/posts/PostDetail';
import PostForm from './components/posts/PostForm';

function App() {
  return (
    <ThemeProvider>
      <PostsProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-[var(--bg)] transition-colors duration-400">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/posts" element={<PostList />} />
                <Route path="/posts/:id" element={<PostDetail />} />
                <Route path="/posts/create" element={<PostForm />} />
                <Route path="/posts/:id/edit" element={<PostForm />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </PostsProvider>
    </ThemeProvider>
  );
}

export default App;
