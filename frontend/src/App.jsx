import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Footer from './components/footer';
import Inicio from './pages/inicio';
import Servicios from './pages/servicios';
import Nosotros from './pages/nosotros';
import Contacto from './pages/contacto';
import "./reset.css"
import "./library.css"

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Inicio/>} />
        <Route path='/servicios' element={<Servicios/>} />
        <Route path='/nosotros' element={<Nosotros/>} />
        <Route path='/contacto' element={<Contacto/>} />
      </Routes>
      <Footer />
    </>
  )
} export default App;
