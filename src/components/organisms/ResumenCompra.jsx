import React from 'react';
import Boton from '../atoms/Boton.jsx';
import { pesos } from '../../services/carrito.js';
export default function ResumenCompra({ total, cantidad, disabled, alComprar }) {
  return <section className="box">
    <h2 className="title is-5">Resumen de compra</h2>
    <p>Subtotal: {pesos(total)}</p><p>Descuento: {pesos(0)}</p>
    <hr/><p className="title is-4">Total: {pesos(total)}</p>
    <p className="mb-3">{cantidad} productos</p>
    <Boton className="is-success is-fullwidth" disabled={disabled} onClick={alComprar}>Realizar compra</Boton>
  </section>;
}
