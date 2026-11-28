import React from "react";
import Imagen from "../atoms/Imagen.jsx";
import Boton from "../atoms/Boton.jsx";
import { pesos } from "../../services/carrito.js";
export default function LineaCarrito({ p, codigo, cantidad, cambiar }) {
  return (
    <article className="registro linea-carrito py-4">
      {p?.imagen ? <Imagen src={p.imagen} alt={p.nombre} className="foto-carrito" /> : <div className="foto-carrito sin-foto-carrito">Sin foto</div>}
      <div className="detalle-carrito">
        <p><strong>{p?.nombre || codigo}</strong></p>
        <p>{p ? pesos(p.precio) : "Ya no disponible"}</p>
        <p>Cantidad: {cantidad}</p>
        {p && <p>Subtotal: {pesos(p.precio * cantidad)}</p>}
        {cambiar && <div className="buttons">
          <Boton aria-label={"Restar " + codigo} onClick={() => cambiar(p || { codigo, stock: 0 }, Math.min(cantidad - 1, p?.stock || 0))}>−</Boton>
          <Boton aria-label={"Sumar " + codigo} disabled={!p || cantidad >= p.stock} onClick={() => cambiar(p, cantidad + 1)}>+</Boton>
          <Boton className="is-danger is-light" onClick={() => cambiar({ codigo, stock: 0 }, 0)}>Quitar</Boton>
        </div>}
      </div>
    </article>
  );
}
