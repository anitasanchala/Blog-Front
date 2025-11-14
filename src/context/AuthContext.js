import { useEffect, useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem("token")
        const userdata = localStorage.getItem("userData")
        if (storedUser && userdata) {
            const parsed = JSON.parse(userdata);
            // if (parsed?.user) {
            setUser(parsed)
            // }
        }
        setLoading(false);
    }, [])

    const login = (userData, credentials) => {
        setUser(userData.user)
        localStorage.setItem("userData", JSON.stringify(userData.user));
        localStorage.setItem("token", userData.token);
    };
    const logOut = () => {
        setUser(null);
        localStorage.removeItem("token")
        localStorage.removeItem("userData")
    };

    return (
        <AuthContext.Provider value={{ user, login, logOut, loading }}>
            {children}
        </AuthContext.Provider>
    )
}