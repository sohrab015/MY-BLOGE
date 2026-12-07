import React from 'react';
import { Bookmark } from 'lucide-react'
const Blog = ({ blog, handleBookMarks }) => {
    // console.log(blog)
    return (
        <div>

            <div className="card bg-base-100 w-64 shadow-sm">
                <figure>
                    <img
                        className="h-36 w-full object-cover"
                        src={blog.coverPhoto}
                        alt="Shoes"
                    />
                </figure>

                <div className="card-body p-4">

                    <div className="author flex gap-3 items-center justify-center">
                        <img className='w-5 rounded-full' src={blog.authorImage} alt="" />
                        <h4>{blog.authorName}</h4>
                    </div>

                    <h2 className="card-title text-base">{blog.name}</h2>

                    <p className="text-sm text-justify">
                        {blog.description}
                    </p>

                    <div className='flex justify-between py-2.5 flex-wrap text-sm'>
                        {
                            blog.status.map((status, idx) => <h3 className='bg-gray-400 py-1.5 px-3 rounded-full text-black font-semibold mt-1'>{status}</h3>)
                        }
                    </div>

                    <div className="card-actions justify-between">
                        <button onClick={() => handleBookMarks(blog)}><Bookmark /></button>
                        <button className="btn btn-primary btn-sm">Mark as Read</button>
                    </div>
                </div>
            </div>

        </div >
    );
};

export default Blog;