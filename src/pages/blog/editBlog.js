import React, { useEffect, useState } from "react";
import '../../App.css';
import { useLocation, useNavigate } from "react-router-dom";
import { editPosts, getPostsById } from "../../api/posts";
import RenderMOdal from "../../components/renderModal";

function EditBlog() {
    const navigate = useNavigate();
    const location = useLocation()
    const post = location.state;

    const [title, setTitle] = useState(post?.title || '');
    const [content, setContent] = useState(post?.content || '');
    const [modalVisible, setModalVisible] = useState(false)
    const [modalMessage, setModalMessage] = useState(false)
    const [postToEdit, setPostToEdit] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!postToEdit) return;

        const blogData = await editPosts({ id: post.id, title, content });

        if (blogData.status !== 200) {
            setModalMessage("Failed to edit blog post")
        } else {
            setModalMessage(blogData.mes || 'Post edited successfully!')
            setModalVisible(true)
            navigate('/welcome');

        }

        setPostToEdit(null)
        setModalVisible(() => setModalVisible(false), 5000);
    };

    const fetchPostById = async (postId) => {
        const getPostDataById = await getPostsById(postId);

        setTitle(getPostDataById?.data?.title || '');
        setContent(getPostDataById?.data?.content || '');
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setPostToEdit(post.id)
        setModalMessage("Are you sure you want to edit this post?")
        setModalVisible(true)
    }

    useEffect(() => {
        if (!post) {
            alert("No post data found");
            navigate('/welcome');
        }
        fetchPostById(post.id)

    }, [navigate]);
    return (
        <div className="container mt-5">
            <div className="page-container w-100">
                <h3 className="text-center mb-4">Edit Blog</h3>
                <form onSubmit={handleFormSubmit} className="d-grid gap-3">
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
                    <button type="submit" className="btn btn-primary" onClick={() => {
                        setPostToEdit(post.id);
                        setModalMessage("Are You Sure You want to edit data?");
                        setModalVisible(true)
                    }}>Submit</button>

                </form>
                <button className="btn btn-primary fw-bold mt-3" type="submit" onClick={() => navigate('/welcome')}>Back</button>
            </div>
            <RenderMOdal show={modalVisible} title={"Are You sure you want to edit this post?"} message={modalMessage} onClose={() => {
                setModalVisible(false);
                setPostToEdit(null);
            }
            } onConfirm={handleSubmit} />
        </div>
    );
}

export default EditBlog;