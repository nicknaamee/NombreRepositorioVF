import React from "react";

export default function Selector({ opciones = [], className = "", ...props }) {
  return (
    <div className={`select is-fullwidth ${className}`.trim()}>
      <select {...props}>
        <option value="">Selecciona</option>
        {opciones.map((opcion) => {
          const valor = typeof opcion === "string" ? opcion : opcion.valor;
          const texto = typeof opcion === "string" ? opcion : opcion.texto;
          return <option key={valor} value={valor}>{texto}</option>;
        })}
      </select>
    </div>
  );
}
