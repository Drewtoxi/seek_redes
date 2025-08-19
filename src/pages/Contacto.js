import React, { useState } from "react";

function Contacto() {
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Gracias ${nombre}, hemos recibido tu mensaje: ${mensaje}`);
    setNombre("");
    setMensaje("");
  };

  return (
    <div>
      <h1>Contacto</h1>
      <form onSubmit={handleSubmit} className="formulario">
        <input
          type="text"
          placeholder="Tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <textarea
          placeholder="Tu mensaje"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          required
        ></textarea>
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Contacto;