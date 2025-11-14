import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/Register';
import CreateBlog from './pages/blog/createBlog';
import Home from './pages/Home';
import EditBlog from './pages/blog/editBlog';

function App() {
  return (
    <>
      <header>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />
      </header>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/welcome" element={<Home />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/edit-blog" element={<EditBlog />} />
      </Routes>
    </>
  );
}

export default App;