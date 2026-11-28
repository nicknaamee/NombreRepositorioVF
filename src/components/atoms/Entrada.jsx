import React from "react";

export default function Entrada({ multilinea = false, className = "", ...props }) {
  const clase = `${multilinea ? "textarea" : "input"} ${className}`.trim();

  return multilinea ? (
    <textarea className={clase} {...props} />
  ) : (
    <input className={clase} {...props} />
  );
}
