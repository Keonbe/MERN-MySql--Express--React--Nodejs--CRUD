import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import axios from "axios";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function Update() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [values, setValues] = useState({ name: "", email: "" });

    useEffect(() => {
        axios.get(`http://localhost:8081/read/${id}`)
            .then(res => {
                const user = res.data[0];
                setValues({ name: user.Name, email: user.Email });
            })
            .catch(err => console.log(err));
    }, [id]);

    const handleChange = e => {
        setValues({ ...values, [e.target.name]: e.target.value });
    };

    const handleSubmit = e => {
        e.preventDefault();
        axios.put(`http://localhost:8081/update/${id}`, values)
            .then(() => navigate("/"))
            .catch(err => console.log(err));
    };

    return (
        <div className="d-flex min-vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-4 mt-5">
                <form onSubmit={handleSubmit}>
                    <h2>Update user</h2>
                    <div className="mb-2">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter name"
                            className="form-control"
                            value={values.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mb-2">
                        <label>Email</label>
                        <input
                            type="text"
                            name="email"
                            placeholder="Enter email"
                            className="form-control"
                            value={values.email}
                            onChange={handleChange}
                        />
                    </div>
                    <button className="btn btn-success me-2">Update</button>
                    <Link className="btn btn-warning" to={`/`}>Back</Link>
                </form>
            </div>
        </div>
    );
}

export default Update;