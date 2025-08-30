import React from 'react'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const BlogTableItem = ({ blog, fetchBlogs, index }) => {
  const { title, createdAt, isPublished } = blog
  const blogDate = new Date(createdAt)
  const {axios}=useAppContext();
  const deleteBlog=async()=>{
    const confirm=window.confirm('Are you sure want to delete this blog?')
    if(!confirm) return;
    try{
      const {data}=await axios.post(`/api/blog/delete`,{id: blog._id})
      if(data.success){
        toast.success(data.message)
        await fetchBlogs()
      }else{
        toast.error(data.message)
      }
    }catch(error){
      toast.error(error.message)
    }
  }
  const togglePublish=async()=>{
    try{
    const {data}=await axios.post(`/api/blog/toggle-publish`,{id: blog._id})
      if(data.success){
        toast.success(data.message)
        await fetchBlogs()
      }else{
        toast.error(data.message)
      }
    }catch(error){
      toast.error(error.message)
    }
  }

  return (
    <tr className='border-b hover:bg-gray-50 transition-all'>
      <th className='px-4 py-4 font-medium text-gray-800'>{index}</th>
      <td className='px-4 py-4 font-semibold text-gray-900'>{title}</td>
      <td className='px-4 py-4 max-sm:hidden'>{blogDate.toDateString()}</td>
      <td className='px-4 py-4 max-sm:hidden'>
        <span
          className={`font-medium ${
            isPublished ? 'text-green-600' : 'text-orange-600'
          }`}
        >
          {isPublished ? 'Published' : 'Unpublished'}
        </span>
      </td>
      <td className='px-4 py-4 flex items-center gap-3 text-xs'>
        <button onClick={togglePublish}
          className='px-3 py-1 border border-green-500 rounded-full text-green-600 hover:bg-green-100 transition'
        >
          {isPublished ? 'Unpublish' : 'Publish'}
        </button>
        <img
          src={assets.cross_icon}
          className='w-6 cursor-pointer hover:scale-110 transition'
          alt='Delete' onClick={deleteBlog}
        />
      </td>
    </tr>
  )
}

export default BlogTableItem
