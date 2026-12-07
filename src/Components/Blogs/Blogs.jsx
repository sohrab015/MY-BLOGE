import React, { useEffect, useState } from 'react';
import Blog from './Blog/Blog';

const Blogs = () => {

    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        fetch("Blogs.json")
            .then(res => res.json())
            .then(data => {
                setBlogs(data)
            })
    }, [])


    return (
        <div>
            <h1>Available Blogs {blogs.length}</h1>

            <div className="all-bl grid justify-center md:grid-cols-2 gap-3.5 ">
                {
                    blogs.map((blog) => <Blog blog={blog}></Blog>)
                }
            </div>
        </div>
    );
};

export default Blogs;