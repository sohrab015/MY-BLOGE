import React from 'react';

const Blog = ({ blog }) => {
    console.log(blog)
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
                    <h2 className="card-title text-base">{blog.name}</h2>

                    <p className="text-sm text-justify">
                        {blog.description}
                    </p>

                    <div className="card-actions justify-end">
                        <button className="btn btn-primary btn-sm">Mark as Read</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Blog;