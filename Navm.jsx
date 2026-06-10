import React from 'react'
import { Link } from "react-router-dom"

export const Navm  = () => {
  return (
    <div>
      <nav>
      <ul>
          <li>
            <Link to="/register">Register</Link>
          </li>
          <li>
            <Link to="/login">login</Link>
          </li>
          <li>
            <Link to="/dash">dashboard</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};
