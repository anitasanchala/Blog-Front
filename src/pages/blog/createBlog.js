import React, { useState } from "react";
import '../../App.css';
import { Link, useNavigate } from "react-router-dom";
import { createPosts } from "../../api/posts";

function CreateBlog() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        if (!token) {
            return alert("You must be logged in to create a blog post");
        }

        const blogData = await createPosts(token, { title, content });
        if (blogData.status !== 200) {
            return alert("Failed to create blog post");
        }

        alert(blogData.mes);
        setTitle('');
        setContent('');
        navigate('/welcome')
    };

    return (
        <div className="container mt-5">
            <div className="page-container w-100">
                <h3 className="text-center mb-4">Create Blog</h3>
                <form onSubmit={handleSubmit} className="d-grid gap-3">
                    <div>
                        <label htmlFor="title" className="form-label">Enter Title:</label>
                        <input
                            type="text"
                            id="title"
                            className="form-control"
                            placeholder="Enter Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="content" className="form-label">Enter Content:</label>
                        <textarea
                            id="content"
                            className="form-control"
                            placeholder="Enter Content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={5}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                    <Link to="/welcome">
                        <button className="navbar-brand fs-5 fw-bold">Back</button>
                    </Link>
                </form>
            </div>
        </div>
    );
}

export default CreateBlog;