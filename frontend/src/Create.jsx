import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

function Create() {
    const [values, setValues] = useState({ name: "", email: "" });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!values.name || !values.email) {
            return alert("Name and Email are required");
        }
        try {
            const res = await axios.post("http://localhost:8081/user", values);
            console.log("Create response:", res.data);
            navigate("/");
        } catch (err) {
            console.error("Error creating user:", err.response?.data || err.message);
            alert("Server error: " + (err.response?.data?.error || err.message));
        }
    };

    return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{ background: "#f8f9fa" }}>
            <div className="w-100" style={{ maxWidth: "500px" }}>
                <div className="bg-white rounded shadow p-4">
                    <h2 className="mb-4 text-center">Create New User</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-2">
                            <label className="form-label">Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter name"
                                value={values.name}
                                onChange={(e) => setValues({ ...values, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="mb-2">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter email"
                                value={values.email}
                                onChange={(e) => setValues({ ...values, email: e.target.value })}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary mt-3 w-100">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Create;