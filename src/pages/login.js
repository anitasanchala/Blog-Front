import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../App.css';
import { loginUser } from "../api/auth";
import { AuthContext } from "../context/AuthContext";

function Login() {
    const [username, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await loginUser({ username, password });
            if (!res) {
                alert("Something went wrong")
            }

            if (res?.data && res?.data?.token) {
                login(res.data, password);
                navigate('/welcome');
            }
        } catch (error) {
            console.log('error', error);
            alert(`Login Failed ${error}`);
        }
    }

    const handleRegister = async () => {
        navigate('/register')
    }

    return (
        <div className="page-container d-flex align-items-center justify-content-center vh-100 bg-light">
            <div className="card p-4 shadow-lg rounded-3" style={{ width: "400px" }}>
                <h2 className="text-center mb-4">Login</h2>
                <form onSubmit={handleSubmit} className="d-grid gap-3">
                    <label>Enter Username:</label>
                    <input
                        className="form-control"
                        placeholder="Username"
                        type="text"
                        value={username}
                        onChange={(e) => setUserName(e.target.value)}
                        required
                    />

                    <label>Enter Password:</label>
                    <input
                        className="form-control"
                        placeholder="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" className="btn btn-primary mt-3">
                        Login
                    </button>
                    <div className="text-center mt-1">
                        <p>Don't have an account?</p>
                        <button
                            type="button"
                            className="btn btn-outline-danger"
                            onClick={handleRegister}
                        >
                            Register
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;