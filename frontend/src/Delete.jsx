import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

function Delete() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:8081/read/${id}`)
            .then(res => setUser(res.data[0]))
            .catch(err => console.error("Error fetching user:", err));
    }, [id]);

    const handleDelete = () => {
        axios.delete(`http://localhost:8081/delete/${id}`)
            .then(() => navigate("/"))
            .catch(err => console.error("Delete error:", err));
    };

    if (!user) {
        return (
            <div className="d-flex min-vh-100 bg-primary justify-content-center align-items-center">
                <div className="bg-white rounded p-4 mt-5">
                    <h2>Loading user...</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="d-flex min-vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-4 mt-5">
                <h2>Delete User</h2>
                <p>Are you sure you want to delete this user?</p>
                <div className="mb-2">
                    <strong>Name:</strong> {user.Name}
                </div>
                <div className="mb-2">
                    <strong>Email:</strong> {user.Email}
                </div>
                <button className="btn btn-danger me-2" onClick={handleDelete}>Delete</button>
                <Link className="btn btn-secondary" to="/">Cancel</Link>
            </div>
        </div>
    );
}

export default Delete;