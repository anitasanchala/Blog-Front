import axiosInstance from "./axiosInstance";

export const loginUser = async (credentials) => {
    const res = await axiosInstance.post('/auth/login', credentials);

    if (!res) {
        alert("Something went wrong");
    }

    if (res?.data.status === 403) {
        alert(res.data.mes);
    }

    if (res?.data.status === 404) {
        alert(res.data.mes)
    }

    return res;
}

export const registerUser = async (data) => {
    try {
        const res = await axiosInstance.post('/auth/register', data);
        if (!res) {
            alert("Something went wrong while register");
        }

        if (res.data.status !== 200) {
            alert(res.data.mes);
        }

        return res;
    } catch (error) {
        console.log("error", error);
    }
};
