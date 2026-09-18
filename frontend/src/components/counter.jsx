import React from "react";
import { useEffect, useRef, useState } from "react";
import "./counter.css";

const CounterItem = ({ value, text, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [scale, setScale] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const increment = Math.ceil(value / (duration / 16));

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        setScale(true);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, value, duration]);

  return (
    <div ref={ref} className={`counter-item ${scale ? "scale" : ""}`}>
      <h2>+{count.toLocaleString()}</h2>
      <p>{text}</p>
    </div>
  );
};

export default function Counter() {
  return (
    <section className="counter-container">
      <CounterItem value={20} text="Proyectos realizados" />
      <CounterItem value={10} text="Empresas satisfechas" />
      <CounterItem value={3585} text="Horas de trabajo" />
      <CounterItem value={1000} text="Cafés" />
    </section>
  );
}

