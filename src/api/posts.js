import axiosInstance from "./axiosInstance";

export const getPosts = async (page) => {
    const res = await axiosInstance.post('/posts/get_posts',{page});
    if (!res) {
        alert("Something went wrong");
    }

    if (res?.data.status === 403) {
        alert("You don't have account please register");
    }

    if (res?.data.status === 404) {
        alert("Password not match")
    }

    return res;
}

export const createPosts = async (token,data) => {
    const res = await axiosInstance.post('/posts/create', { title:data.title, content:data.content });

    if (!res) {
        alert("Something went wrong");
    }

    if (res?.data.status === 403) {
        alert("You don't have account please register");
    }
    
    if (res?.data.status === 400) {
        alert(res.data.mes);
    }

    if (res?.data.status === 404) {
        alert("Password not match")
    }

    if (res?.data.status === 401) {
        alert(res.data.mes)
    }

    return res.data;
}

export const deletePosts = async (postId) => {
    const res = await axiosInstance.post(`/posts/delete_post`,{ postId });

    if (!res) {
        alert("Something went wrong");
    }

    if (res.data.status == 403) {
        alert(res.data.mes);
    }

    return res.data;
}

export const editPosts = async (post) => {
    const res = await axiosInstance.post(`/posts/edit_post`, post);

    if (!res) {
        alert("Something went wrong");
    }

    if (res.data.status == 403) {
        alert(res.data.mes);
    }

    return res.data;
}

export const getPostsById = async (postId) => {
    const res = await axiosInstance.post(`/posts/get_post_by_id`, {id:postId});

    if (!res) {
        alert("Something went wrong");
    }

    if (res.data.status == 403) {
        alert(res.data.mes);
    }

    return res.data;
}