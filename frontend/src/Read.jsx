import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

function Read() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    axios.get(`http://localhost:8081/read/${id}`)
      .then(res => {
        console.log(res.data);
        const payload = Array.isArray(res.data) ? res.data[0] : res.data;
        setUser(payload ?? null);
      })
      .catch(err => {
        console.error("Error fetching user details:", err);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="bg-white rounded shadow p-4" style={{ maxWidth: 700, width: "100%" }}>
        <h2 className="mb-3">User Details</h2>
        {loading ? (
          <p>Loading...</p>
        ) : user ? (
          <>
            <h4>ID: {user.Id ?? user.id}</h4>
            <h4>Name: {user.Name ?? user.name}</h4>
            <h4>Email: {user.Email ?? user.email}</h4>
          </>
        ) : (
          <p>No User Found</p>
        )}
        <Link to="/" className="btn btn-secondary mt-3">Back</Link>
      </div>
    </div>
  );
}

export default Read;