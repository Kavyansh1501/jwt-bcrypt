import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Madona1 = () => {
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");

  const navigate = useNavigate();

  const register = async () => {
    try {
      const res = await axios.post("http://localhost:5000/register", {
        name: name,
        password: pass,
      });

      console.log(res.data);
      alert("Registered Successfully");

      navigate("/login"); 
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <input
        type="text" placeholder="Enter name" onChange={(e) => setName(e.target.value)}/>
      <input
        type="password" placeholder="Enter password" onChange={(e) => setPass(e.target.value)} />
      <button onClick={register}>Register</button>
    </div>
  );
};

export default Madona1;