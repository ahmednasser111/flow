import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { usePosts } from '../../context/PostsContext';

const PostForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPostById, createPost, updatePost, loading: contextLoading, error: contextError } = usePosts();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    title: '',
    body: '',
    userId: 1,
  });

  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      const loadPost = async () => {
        try {
          const response = await getPostById(id);
          setFormData({
            title: response.data.title,
            body: response.data.body,
            userId: response.data.userId,
          });
        } catch (err) {
          console.error('Failed to load post for editing:', err);
        }
      };
      loadPost();
    }
  }, [id, isEditMode, getPostById]);

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Required';
    if (!formData.body.trim()) errors.body = 'Required';
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      setLoading(true);
      if (isEditMode) {
        await updatePost(id, formData);
      } else {
        await createPost(formData);
      }
      navigate('/posts');
    } catch (err) {
      console.error('Failed to save post:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 md:py-24 transition-colors duration-500">
      <div className="flex flex-col items-center text-center mb-24">
        <Link to="/posts" className="text-[10px] font-bold text-gray-400 hover:text-black dark:hover:text-white transition-colors uppercase tracking-widest mb-12">
           &larr; Back to Feed
        </Link>
        <h1 className="text-4xl font-bold text-black dark:text-white tracking-tight mb-4">
          {isEditMode ? 'Refine' : 'Draft'} Flow.
        </h1>
        <p className="text-sm font-medium text-gray-400 dark:text-gray-600 italic">
          Capturing thought, simplified.
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-[var(--bg-card)] border border-gray-100 dark:border-gray-950 rounded-2xl p-8 md:p-16 shadow-2xl shadow-gray-50/50 dark:shadow-none relative group transition-all hover:border-gray-200">
        
        {(contextError) && (
          <div className="mb-10 p-4 border border-red-100 text-red-600 text-[10px] font-bold uppercase tracking-widest rounded-lg">
            {contextError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-16">
          {/* Title */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label htmlFor="title" className="text-[10px] font-bold uppercase tracking-widest text-gray-300 dark:text-gray-700">Headline</label>
              {formErrors.title && <span className="text-[10px] font-bold text-red-500 uppercase">{formErrors.title}</span>}
            </div>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Post title"
              className="w-full px-0 py-4 bg-transparent border-b border-gray-100 dark:border-gray-900 focus:border-indigo-600 transition-colors outline-none text-2xl font-bold tracking-tight text-black dark:text-white placeholder-gray-100 dark:placeholder-gray-900"
            />
          </div>

          {/* Body */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
               <label htmlFor="body" className="text-[10px] font-bold uppercase tracking-widest text-gray-300 dark:text-gray-700">Content</label>
               {formErrors.body && <span className="text-[10px] font-bold text-red-500 uppercase">{formErrors.body}</span>}
            </div>
            <textarea
              id="body"
              name="body"
              value={formData.body}
              onChange={handleChange}
              rows="6"
              placeholder="Your thoughts..."
              className="w-full px-6 py-6 bg-[var(--bg-muted)] border border-gray-50 dark:border-gray-900 rounded-xl transition-colors outline-none text-lg font-medium text-gray-500 dark:text-gray-400 placeholder-gray-200 dark:placeholder-gray-800"
            ></textarea>
          </div>

          {/* Button */}
          <div className="pt-8">
            <button
              type="submit"
              disabled={loading || contextLoading}
              className="w-full px-10 py-4 bg-indigo-600 text-white font-bold text-sm rounded-xl hover:bg-black transition-colors disabled:opacity-20 uppercase tracking-widest"
            >
              {loading || contextLoading ? 'Processing' : 'Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostForm;
