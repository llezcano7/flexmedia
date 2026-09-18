import React from 'react';
import { Link } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import './header.css';

export default function Header() {
    return (
        <>
            <div className='top-header container'>
                <p> <MdEmail className='email-icon' /> contacto@flexmedia.com</p>
                <p> <FaPhone className='phone-icon' /> +59 4 2944 149983</p>
            </div>
            <div className='header-container container'>
                <Link to="/"> <img className='logo' src="/public/flexmedia-logo1.png" alt="logo principal de Flex Media"/></Link>
                <nav className='navigator'>
                    <Link to="/">Inicio</Link>
                    <Link to="/servicios">Servicios</Link>
                    <Link to="/nosotros">Nosotros</Link>
                    <Link to="/contacto">Contacto</Link>
                </nav>
            </div>
        </>
    )
}
