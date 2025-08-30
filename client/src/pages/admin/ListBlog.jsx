import React, { useEffect, useState } from 'react'
import BlogTableItem from '../../components/admin/BlogTableItem'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const ListBlog = () => {
  const [blogs, setBlogs] = useState([])
  const {axios}=useAppContext();

  const fetchBlogs = async () => {
    try{
      const {data}=await axios.get('/api/admin/blogs')
      if(data.success){
        setBlogs(data.blogs)
      }else{
        toast.error(data.message)
      }
    }catch(error){
      error.error(error.message)
    }
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-blue-50/50 min-h-screen'>
      <h1 className='text-2xl font-semibold text-gray-800 mb-4'>📚 All Blogs</h1>

      <div className='relative max-w-6xl overflow-x-auto rounded-xl shadow-lg bg-white scrollbar-hide'>
        <table className='w-full text-sm text-gray-700'>
          <thead className='bg-green-100 text-gray-700 text-xs uppercase font-semibold tracking-wide'>
            <tr>
              <th className='px-4 py-4 rounded-tl-xl'>#</th>
              <th className='px-4 py-4'>Blog Title</th>
              <th className='px-4 py-4 max-sm:hidden'>Date</th>
              <th className='px-4 py-4 max-sm:hidden'>Status</th>
              <th className='px-4 py-4 rounded-tr-xl'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {blogs.map((blog, index) => (
              <BlogTableItem
                key={blog._id}
                blog={blog}
                fetchBlogs={fetchBlogs}
                index={index + 1}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListBlog
