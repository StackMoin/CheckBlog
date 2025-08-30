
import React from 'react';
import { useNavigate } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  const { title, description, category, image, _id } = blog;
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/blog/${_id}`)}
      className="relative w-full rounded-xl overflow-hidden bg-white shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 cursor-pointer group"
    >
      {/* Image with Overlay */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Category Badge */}
      <span className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-green-500 to-teal-500 text-white text-xs font-semibold rounded-full shadow-md transform group-hover:-translate-y-1 transition-all duration-300">
        {category}
      </span>

      {/* Content */}
      <div className="p-6">
        <h5 className="mb-3 text-lg font-bold text-gray-900 tracking-tight group-hover:text-green-600 transition-colors duration-300">
          {title}
        </h5>
        <p
          className="text-sm text-gray-600 line-clamp-2"
          dangerouslySetInnerHTML={{ __html: description.slice(0, 100) + '...' }}
        ></p>
      </div>

      {/* Decorative Hover Border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-green-400/50 rounded-xl transition-all duration-300 pointer-events-none"></div>

      {/* Custom CSS for Animations */}
      <style jsx>{`
        .group:hover {
          transform: perspective(1000px) rotateX(2deg) rotateY(2deg);
        }
      `}</style>
    </div>
  );
};

export default BlogCard;