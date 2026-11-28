import React, { useState } from "react";
import { useTienda } from "../../context/TiendaContext.jsx";
import { tiendaAPI } from "../../services/api.js";

export default function Encabezado({ titulo = "Título" }) {
  const { usuario, lineas, cargando, recargar } = useTienda();
  const [error, setError] = useState("");
  const cantidad = lineas.reduce((s, l) => s + l.cantidad, 0);
  async function salir() {
    try {
      await tiendaAPI.pedir("salir");
      await recargar();
      location.assign("index.html");
    } catch (e) { setError(e.message); }
  }
  return (
    <header className="header">
      <div className="cabecera-tienda">
        <h1 className="title">{titulo}</h1>
        {!cargando && <div className="accesos-cuenta">
          <a href="cuenta.html" className="acceso-cuenta">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/></svg>
            {usuario ? "Mi cuenta" : "Ingresar"}
          </a>
          {!usuario && <a href="cuenta.html?registro=1" className="acceso-cuenta">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="7" r="4"/><path d="M2 22v-3a7 7 0 0 1 14 0v3M19 7v8m-4-4h8"/></svg>Registrarse
          </a>}
          {usuario?.rol !== "Vendedor" && <a href="carrito.html" className="acceso-cuenta">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l2 15H3L5 7Zm3 0V5a4 4 0 0 1 8 0v2"/></svg>Carrito ({cantidad})
          </a>}
          {usuario && <button type="button" className="acceso-cuenta" onClick={salir}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3H3v18h7M8 12h13m-5-5 5 5-5 5"/></svg>Salir
          </button>}
        </div>}
      </div>
      {error && <p role="alert">{error}</p>}
    </header>
  );
}
