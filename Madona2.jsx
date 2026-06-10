import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Madona2   = () => {
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");

  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        name: name,
        password: pass,
      });

      if (res.data && res.data.success) {
        console.log(res.data.token);

        localStorage.setItem("token", res.data.token);

        alert("Login successfully");

        navigate("/dash");
      } else {
        alert(res.data.message || "Login failed");
      }
    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  return (
    <div>
      <input
        type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)}/>
      <input
        type="password" placeholder="Enter password" value={pass} onChange={(e) => setPass(e.target.value)} />
      <button onClick={login}>Login</button>
    </ div>
  );
};

export default Madona2;
