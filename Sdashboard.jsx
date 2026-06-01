import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import "./Sdashboard.css";

const Sdashboard = () => {
    const navigate = useNavigate();
    const [result, setResult] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        exp: "",
        mfd: "",
        rate: ""
    });

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/Slogin");
            return;
        }

        axios.get("http://localhost:5000/site/dashboard", {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
            .then((res) => {
                console.log(res.data);
            })
            .catch((error) => {
                console.error(error);
            });

    }, [navigate]);
    const logout = () => {
        localStorage.removeItem("token");
        navigate("/Slogin");
    };
    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value
        });
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        axios.post("http://localhost:5000/site/insert", formData, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then((res) => {
                console.log(res.data);
                alert("Inserted in MySQL ✅");
            })
            .catch((err) => {
                console.error(err);
            });
    };
    const readdata = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.post(
                'http://localhost:5000/site/read',
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setResult(res.data.data);

            if (res.data.data.length === 0) {
                alert("No data found");
            }

        } catch (error) {
            console.error(error);
        }
    };
    const clearData = () => {
        setResult([]);
    };
    return (
        <div className="dashboard-container">
            <div className="dashboard-card">
                <h1 className="dashboard-title">Welcome to Dashboard 🚀</h1>
                <p className="dashboard-subtitle">You are successfully logged in</p>

                {/* INSERT BUTTON */}
                <button
                    className="insert-btn"
                    onClick={() => setShowForm(true)}
                >
                    Insert Medicine
                </button>
                <button className="read-btn" onClick={readdata}>Read Data</button>
                <div className="data-container">
                    {result.map((item, index) => (
                        <div className="data-item" key={index}>
                            <p><strong>Name:</strong> {item.name}</p>
                            <p><strong>Category:</strong> {item.category}</p>
                            <p><strong>MFD:</strong> {item.mfd}</p>
                            <p><strong>EXP:</strong> {item.exp}</p>
                            <p><strong>Rate:</strong> ₹{item.rate}</p>
                        </div>
                    ))}
                    {result.length > 0 && (
                        <button className="cancel-btn" onClick={clearData}>
                            Cancel / Clear Data
                        </button>
                    )}
                </div>
                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>

                {/* FORM */}
                {showForm && (
                    <div className="form-container">
                        <form onSubmit={handleSubmit}>
                            <input type="text" name="name" placeholder="Medicine Name" onChange={handleChange} required />
                            <input type="text" name="category" placeholder="Category" onChange={handleChange} required />
                            <input type="date" name="mfd" onChange={handleChange} required />
                            <input type="date" name="exp" onChange={handleChange} required />
                            <input type="number" name="rate" placeholder="Rate" onChange={handleChange} required />

                            <button type="submit">Submit</button>
                            <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
                        </form>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Sdashboard;