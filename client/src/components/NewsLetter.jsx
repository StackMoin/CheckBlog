import React from 'react';

const NewsLetter = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-4 my-32 px-4">
      <h1 className="text-2xl md:text-4xl font-semibold text-gray-800">
        Never Miss a Blog
      </h1>
      <p className="text-gray-500 text-sm md:text-base max-w-xl">
        Subscribe to get the latest blogs, new tech trends, and exclusive news directly to your inbox.
      </p>

      <form className="flex w-full max-w-xl mt-4">
        <input
          type="email"
          placeholder="Enter your email"
          required
          className="w-full px-4 py-3 rounded-l-md border border-gray-300 outline-none text-sm text-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-green-400 transition-all"
        />
        <button
          type="submit"
          className="px-6 md:px-10 py-3 bg-green-500 text-white font-medium rounded-r-md hover:bg-green-600 transition-all"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default NewsLetter;
