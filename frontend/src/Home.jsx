import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8081")
        .then(res => setData(res.data))
        .catch(err => console.error("Error fetching data:", err));
    }, []);

    console.log(data);

    return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{ background: "#f8f9fa" }}>
            <div className="w-100" style={{ maxWidth: "700px" }}>
                <div className="bg-white rounded shadow p-4">
                    <h2 className="mb-4 text-center">User Table</h2>
                    <div>
                        <Link to="/create" className="btn btn-success mb-3">Create New User</Link>
                    </div>
                    <div className="table-responsive">
                        <table className="table table-striped table-bordered align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody> 
                                {data.map((user, index) => ( // tboy must reflect values from db(case sensitive)
                                    <tr key={index}>
                                        <td>{user.Id}</td>
                                        <td>{user.Name}</td>
                                        <td>{user.Email}</td>
                                        <td>
                                            <div className="d-flex gap-2">
                                                <Link to={`/read/${user.Id}`} className="btn btn-sm btn-primary">Read</Link>
                                                <Link to={`/edit/${user.Id}`} className="btn btn-sm btn-warning">Edit</Link>
                                                <Link to={`/delete/${user.Id}`} className="btn btn-sm btn-danger">Delete</Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Home;