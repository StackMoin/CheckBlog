import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { assets } from '../assets/assets';
import Navbar from '../components/Navbar';
import moment from 'moment';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Blog = () => {
  const { id } = useParams();
  const { axios } = useAppContext();
  const [data, setData] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');

  // Fetch blog content
  const fetchBlogData = async () => {
    try {
      const { data } = await axios.get(`/api/blog/${id}`);
      data.success ? setData(data.blog) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Fetch comments for this blog
  const fetchComments = async () => {
    try {
      const { data } = await axios.post('/api/blog/comments', { blogId: id });
      if (data.success) {
        setComments(data.comments);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Add new comment
  const addComment = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/api/blog/addComment', { blog: id, name, content });
      if (data.success) {
        toast.success(data.message);
        setName('');
        setContent('');
        fetchComments(); // Refresh comments after adding
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchBlogData();
    fetchComments();
  }, []);

  return data ? (
    <div className="relative min-h-screen">
      {/* Layered Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-300 via-teal-400 to-blue-500 opacity-15 blur-3xl z-[-2]" />
      <div className="absolute inset-0 bg-gradient-to-tl from-pink-300 via-purple-300 to-indigo-400 opacity-10 blur-2xl z-[-1]" />

      {/* Gradient Image */}
      <img
        src={assets.gradientBackground}
        alt=""
        className="absolute -top-24 -z-10 opacity-40 w-full pointer-events-none"
      />

      <Navbar />

      {/* Header Section */}
      <div className="text-center mt-20 px-4">
        <p className="text-green-600 py-4 font-semibold text-sm tracking-wide">
          Published On {moment(data.createdAt).format('MMMM Do YYYY')}
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 max-w-3xl mx-auto leading-tight tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500">{data.title}</span>
        </h1>
        <h2 className="my-5 max-w-lg mx-auto text-gray-600 text-base sm:text-lg font-medium truncate">
          {data.subTitle}
        </h2>
        <p className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 bg-green-100/60 text-green-700 text-sm font-semibold shadow-sm animate-pulse">
          Niom <img src={assets.star} className="w-4 animate-spin-slow" alt="star" />
        </p>
      </div>

      {/* Blog Content */}
      <div className="mx-5 max-w-5xl md:mx-auto my-10">
        <div className="relative rounded-3xl overflow-hidden shadow-xl mb-8">
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        <div
          className="rich-text max-w-3xl mx-auto text-gray-800 leading-relaxed text-base sm:text-lg"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />

        {/* Comments Section */}
        <div className="mt-14 mb-10 max-w-3xl mx-auto">
          <p className="font-semibold text-xl text-gray-900 mb-6">Comments ({comments.length})</p>
          <div className="flex flex-col gap-6">
            {comments.map((item, index) => (
              <div
                key={index}
                className="relative bg-white/60 backdrop-blur-md border border-green-500/20 p-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={assets.user_icon}
                    alt="user"
                    className="w-8 h-8 rounded-full border border-green-400/50 transform hover:scale-110 transition-transform duration-300"
                  />
                  <p className="font-semibold text-gray-800">{item.name}</p>
                </div>
                <p className="text-sm text-gray-600 max-w-md ml-11">{item.content}</p>
                <div className="absolute right-4 bottom-3 text-xs text-gray-500">
                  {moment(item.createdAt).fromNow()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Comment */}
        <div className="max-w-3xl mx-auto mb-16">
          <p className="font-semibold text-xl text-gray-900 mb-6">Add a Comment</p>
          <form
            onSubmit={addComment}
            className="flex flex-col items-start gap-4 max-w-lg bg-white/50 backdrop-blur-sm p-6 rounded-xl shadow-md"
          >
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type="text"
              placeholder="Your Name"
              required
              className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-400 bg-white/80 text-gray-800 placeholder-gray-400 transition-all duration-300"
            />
            <textarea
              onChange={(e) => setContent(e.target.value)}
              value={content}
              placeholder="Your Comment"
              required
              className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-400 bg-white/80 text-gray-800 placeholder-gray-400 transition-all duration-300 resize-y h-32"
            ></textarea>
            <button
              type="submit"
              className="bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg px-8 py-2 font-medium hover:from-green-600 hover:to-teal-600 hover:scale-105 transition-all duration-300 shadow-md"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Share Section */}
        <div className="my-24 max-w-3xl mx-auto">
          <p className="font-semibold text-xl text-gray-900 my-6">Share this Article</p>
          <div className="flex gap-4 justify-center">
            <a href="#" className="group">
              <img
                src={assets.facebook_icon}
                width={50}
                alt="facebook"
                className="transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
              />
            </a>
            <a href="#" className="group">
              <img
                src={assets.twitter_icon}
                width={50}
                alt="twitter"
                className="transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
              />
            </a>
            <a href="#" className="group">
              <img
                src={assets.googleplus_icon}
                width={50}
                alt="googleplus"
                className="transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
              />
            </a>
          </div>
        </div>
      </div>

      <Footer />

      {/* Custom CSS for Animations */}
      <style jsx>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  ) : (
    <Loader />
  );
};

export default Blog;