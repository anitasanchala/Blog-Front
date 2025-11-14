import React, { useCallback, useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../App.css';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';
import { deletePosts, editPosts, getPosts } from '../api/posts';
import EditBlog from './blog/editBlog';
import HomeNavbar from '../components/homeNavbar';
import RenderMOdal from '../components/renderModal';

function Home() {
  const { user, login, loading } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const navigate = useNavigate();

  const [expandedPostId, setExpandedPostId] = useState(null)

  const [modalVisible, setModalVisible] = useState(false)
  const [postToDelete, setPostToDelete] = useState('')
  const [modalMessage, setModalMessage] = useState('')

  const handleLogin = useCallback(async () => {
    try {
      const userData = localStorage.getItem("loginCreds");
      if (!userData) return;
      let parsedata = JSON.parse(userData);
      const data = await loginUser(parsedata);
      if (data?.user && data.token) {
        login(data, parsedata)
      }
    } catch (error) {
      alert(error);
    }
  }, [login])

  const postsPerPage = 10;
  const getPostsData = async () => {
    const res = await getPosts(currentPage);
    const response = res?.data;
    if ((response?.data?.data)) {
      setPosts(response?.data?.data);
      const totalPosts = response?.data?.totalPosts || 0;
      setTotalPages(Math.ceil(totalPosts / postsPerPage));
    } else {
      setPosts([]);
      setTotalPages(1);
    }
  }

  const handleDeletePosts = async () => {
    if (!postToDelete) return;

    const deletePost = await deletePosts(postToDelete);
    if (deletePost.status === 200) {
      getPostsData();
    } else {
      alert("Failed to delete post");
    }
    setPostToDelete(null)
    setModalVisible(() => setModalVisible(false), 500);
  }

  const handleEditPosts = async (post) => {
    navigate(`/edit-blog`, { state: post });
  }

  const handleSeeMore = (id) => {
    setExpandedPostId(id === expandedPostId ? null : id)
  }

  useEffect((e) => {
    if (!loading) {
      getPostsData();
    }
  }, [loading, user, handleLogin, currentPage]);

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>; // ✅ Prevent premature render
  }

  return (
    <>
      <div className="container mt-5">
        <HomeNavbar></HomeNavbar>
        <div className="page-container">
          {user && (
            <>
              <h2>Welcome, {user?.username || 'Guest'}!</h2>
              <p className='text-center'>You’ve successfully logged in. Enjoy your blog experience!</p>
              <h3 className="mt-4">Blogs</h3>
              <table className="table table-bordered mt-3">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: "5%" }}>Id</th>
                    <th style={{ width: "15%" }}>Title</th>
                    <th style={{ width: "60%" }}>Content</th>
                    <th style={{ width: "20%" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.length > 0 ? (
                    posts?.map((post, i) => (
                      <tr key={post.id}>
                        <td>{(currentPage - 1) * postsPerPage + i + 1}</td>
                        <td>{post.title}</td>
                        <td>{
                          post.content.length > 100 ?
                            <>
                              <span>{expandedPostId === post.id ? post.content : `${post.content.slice(0, 100)}...`}</span>
                              <a type='button' className='btn btn-link p-0' onClick={() => handleSeeMore(post.id)}>
                                {expandedPostId === post.id ? 'See Less' : 'See More'}
                              </a>
                            </>
                            : (post.content)
                        }
                        </td>
                        <td className='d-flex'>
                          <button className="btn btn-sm btn-danger me-2 w-50" onClick={() => {
                            setPostToDelete(post.id)
                            setModalMessage('Are You Sure You want to delete post?')
                            setModalVisible(true)
                          }}>Delete</button>
                          <br></br>
                          <br></br>
                          <button className="btn btn-sm btn-secondary w-50" onClick={() => handleEditPosts(post)}>Edit</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center text-muted">No posts found</td>
                    </tr>
                  )}
                </tbody>
              </table>
              <RenderMOdal show={modalVisible} title={'Are You Sure You want to delete post?'} message={modalMessage} onClose={() => { setModalVisible(false); setPostToDelete(null) }} onConfirm={handleDeletePosts}></RenderMOdal>
            </>
          )}
          <div className='pagination display-flex justify-content-center align-items-center gap-3'>
            <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>Prev</button>
            <span>Page {currentPage}</span>
            <button onClick={() => setCurrentPage(prev => prev + 1)} disabled={currentPage >= totalPages}>Next</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;