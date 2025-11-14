import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import '../App.css';

function HomeNavbar() {
    const { user, logOut } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const logoutUser = () => {
        logOut();
        navigate('/');
    }
    return (
        <div className="container d-flex justify-content-between align-items-center py-2">
            <div className="d-flex justify-content-between align-items-center gap-5 mx-5 px-4 py-3">
                {!user || !user?.username ? (
                    <>
                        <Link to="/register">
                            <button className="navbar-brand fs-5 fw-bold">Register</button>
                        </Link>
                    </>
                ) : (
                    <>
                        {/* <span className="text-muted me-2">Welcome, <strong>{user?.username}</strong></span> */}
                        <Link to="/welcome">
                            <button className="navbar-brand fs-5 fw-bold">Home</button>
                        </Link>
                        <Link to="/create">
                            <button className="navbar-brand fs-5 fw-bold">Create</button>
                        </Link>
                        <button className="btn btn-outline-danger" onClick={logoutUser}>Logout</button>
                    </>
                )}
            </div>
        </div>
    )
}

export default HomeNavbar;
