import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePosts } from '../../context/PostsContext';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPostById, deletePost, loading: contextLoading, error: contextError } = usePosts();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPostData = async () => {
      try {
        setLoading(true);
        const response = await getPostById(id);
        // The context returns { data, comments, isLocal }
        setPost(response.data);
        setComments(response.comments || []);
      } catch (err) {
        console.error('Failed to load post details:', err);
        setError('Chronicle not found.');
      } finally {
        setLoading(false);
      }
    };

    loadPostData();
  }, [id, getPostById]);

  const handleDelete = async () => {
    if (window.confirm('Delete post?')) {
      try {
        await deletePost(parseInt(id) || id);
        navigate('/posts');
      } catch (err) {
        console.error('Failed to delete post:', err);
      }
    }
  };

  if (loading || contextLoading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-32 space-y-12 animate-pulse text-center">
        <div className="h-10 w-2/3 bg-gray-50 dark:bg-gray-950 rounded-lg mx-auto" />
        <div className="space-y-4 pt-12">
          <div className="h-4 w-full bg-gray-50 dark:bg-gray-950 rounded-full" />
          <div className="h-4 w-full bg-gray-50 dark:bg-gray-950 rounded-full" />
          <div className="h-4 w-2/3 bg-gray-50 dark:bg-gray-950 rounded-full" />
        </div>
      </div>
    );
  }

  if (error || contextError || !post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-48 text-center">
        <h2 className="text-2xl font-bold text-black dark:text-white mb-6 uppercase tracking-widest">Chronicle Lost.</h2>
        <Link to="/posts" className="text-xs font-bold text-indigo-600 uppercase tracking-widest hover:text-black transition-colors underline decoration-2 underline-offset-8">Return to Feed</Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-6 py-12 md:py-32 transition-colors duration-500">
      {/* Navigation & Controls */}
      <div className="flex justify-between items-center mb-24 border-b border-gray-50 dark:border-gray-950 pb-8">
        <Link to="/posts" className="text-[10px] font-bold text-gray-400 hover:text-black dark:hover:text-white transition-colors uppercase tracking-widest">
           &larr; Back to Feed
        </Link>
        <div className="flex space-x-12">
          <Link to={`/posts/${id}/edit`} className="text-[10px] font-bold text-gray-400 hover:text-black dark:hover:text-white transition-colors uppercase tracking-widest">Edit</Link>
          <button onClick={handleDelete} className="text-[10px] font-bold text-gray-400 hover:text-red-500 transition-colors uppercase tracking-widest">Drop</button>
        </div>
      </div>

      <header className="mb-20">
        <div className="flex items-center space-x-4 mb-8 text-[10px] font-bold text-gray-300 dark:text-gray-700 tracking-widest uppercase">
           <span>Post {post.id}</span>
           <span className="w-1 h-1 rounded-full bg-gray-100 dark:bg-gray-950"></span>
           <span>Author {post.userId}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white leading-tight mb-12 tracking-tight">
          {post.title}
        </h1>
        <div className="text-[10px] font-bold text-gray-300 dark:text-gray-700 uppercase tracking-widest flex items-center space-x-6">
           <span>{post.reactions?.likes || 0} Likes</span>
           <span>{Math.floor(post.body.length / 50)} Min read</span>
        </div>
      </header>

      <section className="text-lg md:text-xl leading-relaxed text-gray-500 dark:text-gray-400 font-medium mb-32 transition-colors duration-500">
        {post.body}
      </section>

      {/* Discussion Section */}
      <section className="pt-24 border-t border-gray-50 dark:border-gray-950">
        <h3 className="text-xs font-bold text-black dark:text-white uppercase tracking-widest mb-16 underline decoration-2 underline-offset-8 decoration-indigo-600">Discussions</h3>
        <div className="space-y-16">
           {comments.map((comment) => (
             <div key={comment.id} className="group p-6 rounded-2xl bg-[var(--bg-muted)] transition-colors">
               <div className="flex items-center space-x-4 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-950 flex items-center justify-center font-bold text-gray-400 dark:text-gray-600 text-[10px]">
                     {comment.user?.username?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-widest">{comment.user?.username || 'Anonymous'}</span>
               </div>
               <p className="text-base font-medium text-gray-400 dark:text-gray-600 leading-relaxed max-w-2xl">
                 {comment.body}
               </p>
             </div>
           ))}
           {comments.length === 0 && (
             <p className="text-[10px] font-bold text-gray-300 dark:text-gray-800 uppercase tracking-widest italic">No insights yet.</p>
           )}
        </div>
      </section>
    </article>
  );
};

export default PostDetail;
