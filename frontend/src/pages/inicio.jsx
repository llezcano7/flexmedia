import React from 'react';
import './inicio.css'
import WordsCarrousel from '../components/wordscarrousel';
import { FaLaptopCode } from "react-icons/fa";
import { FaRobot } from "react-icons/fa6";
import { FaPencilAlt } from "react-icons/fa";
import { FaCreditCard } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa6";
import { SiSimpleanalytics } from "react-icons/si";
import { GrGroup } from "react-icons/gr";
import { PiPencilLine } from "react-icons/pi";
import { RiKanbanView } from "react-icons/ri";
import { LuBicepsFlexed } from "react-icons/lu";
import Counter from '../components/counter';

export default function Inicio() {
    return (
        <>
            <section className='hero-section container'>
                <div className='hero-text'>
                    <h1>Comunicación &<br />Marketing digital</h1>
                    <h3>Comunicación con propósito, marketing con impacto</h3>
                </div>
                <button>
                    <span>Escribinos</span>
                </button>
            </section>
            <div>
                <WordsCarrousel />
            </div>
            <section className='services-section block-start container'>
                <div className='section-text'>
                    <h2> <span>Soluciones digitales</span> <br />adaptadas a tu empresa</h2>
                </div>
                <div className='grid-inicio card'>
                    <div className='grid'>
                        <p><FaLaptopCode className='icon' /></p>
                        <h3>Diseño y Desarrollo de Páginas Web</h3>
                        <p>Landing pages | E-commerce | Institucional | Gestión de dominios, servidores y correos corporativos | SEO | Mantenimiento web</p>
                    </div>
                    <div className='grid'>
                        <p><FaPencilAlt className='icon' /></p>
                        <h3>Branding / Rebranding</h3>
                        <p>Creación de marca | identidad visual | Tone of voice | Diferenciación | Coherencia comunicativa </p>
                    </div>
                    <div className='grid'>
                        <p><FaCreditCard className='icon' /></p>
                        <h3>Paid Media</h3>
                        <p>Meta ADS (Facebook e Instagram) | Google ADS </p>

                    </div>
                    <div className='grid'>
                        <p><FaAppStoreIos className='icon' /></p>
                        <h3>Desarrollo de APPs</h3>
                        <p>Aplicaciones intuitivas y colaborativas mediante el uso de Appsheet</p>
                    </div>
                    <div className='grid last-cell-1'>
                        <p><SiSimpleanalytics className='icon' /></p>
                        <h3>Análisis de datos</h3>
                        <p>Métricas de Social Media | Metricas de página web | Análisis de campañas publicitarias</p>
                    </div>
                    <div className='grid last-cell-2'>
                        <p><FaRobot className='icon' /></p>
                        <h3>Automatizaciones</h3>
                        <p>Chatbots para evitar procesos repetitivos y gestionar de manera más eficiente el tiempo de trabajo</p>
                    </div>
                </div>
            </section>
            <section className='section-about block-start'>
                <div className='about-content'>
                    <p>Somos un grupo de profesionales de la comunicación, el diseño, el marketing y la programación que se juntaron con el objetivo de crear soluciones digitales para empresas que buscan crecer y potenciar su presencia online.
                        <br />
                        <br />Acá primero escuchamos, luego organizamos, planificamos y finalmente ejecutamos estrategias para que tu empresa escale de forma medible y sostenible en el tiempo, buscando que cada acción tenga un impacto positivo.</p>
                </div>
            </section>
            <section className='section-how container'>
                <div className='section-how-title'>
                    <h3>Cómo trabajamos</h3>
                </div>
                <div className='box-container'>
                    <div class="box">
                        <div class="content">
                            <GrGroup className='box-icon' />
                            <h2>Reunión</h2>
                            <p>Reunión entre nuestro equipo y el tuyo para conocer objetivos, necesidades y expectativas.</p>
                        </div>
                    </div>
                    <div class="box">
                        <div class="content">
                            <RiKanbanView className='box-icon' />
                            <h2>Estrategia</h2>
                            <p>Reunión entre nuestro equipo y el tuyo para conocer objetivos, necesidades y expectativas.</p>
                        </div>
                    </div>
                    <div class="box">
                        <div class="content">
                            <PiPencilLine className='box-icon' />
                            <h2>Presentación</h2>
                            <p>Reunión entre nuestro equipo y el tuyo para conocer objetivos, necesidades y expectativas.</p>
                        </div>
                    </div>
                    <div class="box">
                        <div class="content">
                            <LuBicepsFlexed className='box-icon' />
                            <h2>Manos a la obra</h2>
                            <p>Reunión entre nuestro equipo y el tuyo para conocer objetivos, necesidades y expectativas.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className='counter-container container'>
                <Counter />
            </section>
            <section className='companies container'>
                <div className='companies-title'>
                    <h2>Nuestros últimos <br /><span> proyectos</span></h2>
                </div>
                <div className='companies-proyects'>
                </div>
            </section>
        </>
    )
}