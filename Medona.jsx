import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navm} from './Navm';
import Madona1 from './Hello/Madona1';
import Madona2 from './Hello/Madona2';
import Madona3 from './Hello/Madona3';

export const Medona = () => {
    return (
        <Router>
            <Navm />
            <Routes>
                <Route path="/register" element={<Madona1 />} />
                <Route path="/login" element={<Madona2 />} />
                <Route path="/dash" element={<Madona3/>} />
            </Routes>
        </Router>
    );
}

export default Medona;  