import { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../App.css';
import { registerUser } from "../api/auth";

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            setIsLoading(true)
            const res = await registerUser({ username, password });
            if (res) {
                setIsLoading(false)
                navigate('/')
            }
        } catch (error) {
            setIsLoading(false)
        }
    }

    return (
        <>
            <div className="page-container d-flex align-items-center justify-content-center vh-100 bg-light">
                <div className="card p-4 shadow-lg rounded-3" style={{ width: "400px" }}>

                    <h2>Register</h2>
                    {
                        isLoading ? (<div className="text-center mt-5">
                            <div className="spinner-border text-success" role="status"></div>
                            <p className="mt-2">Registering user, please wait...</p>
                        </div>
                        ) :
                            (
                                <form onSubmit={handleRegister} className="d-grid gap-3">
                                    <label>Enter Username:</label>
                                    <input
                                        placeholder="Username"
                                        type="text"
                                        className="form-control"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                    />

                                    <label>Enter Password:</label>
                                    <input
                                        placeholder="Password"
                                        type="password"
                                        className="form-control"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button type="submit" className="btn btn-outline-danger mt-3" >Register</button>
                                </form>
                            )
                    }
                </div>
            </div >
        </>
    )
}

export default Register;