import React, { useEffect, useState } from "react";

function Servicios() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
    <div>
      <h1>Nuestros Servicios</h1>
      <ul>
        <li>Reparación de equipos de cómputo</li>
        <li>Instalación y mantenimiento de redes</li>
        <li>Soporte remoto y presencial</li>
        <li>Mantenimiento preventivo, y correctivo de equipos de computo</li>
      </ul>
    </div>
  );
}

export default Servicios;