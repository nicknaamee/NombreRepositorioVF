import React, { useState, useRef } from 'react';
import PlantillaPagina from '../templates/PlantillaPagina.jsx';
import LineaCarrito from '../molecules/LineaCarrito.jsx';
import ResumenCompra from '../organisms/ResumenCompra.jsx';
import ModalPago from '../organisms/ModalPago.jsx';
import { useTienda } from '../../context/TiendaContext.jsx';
import { tiendaAPI } from '../../services/api.js';
import { escribirCarrito, pesos } from '../../services/carrito.js';
export default function FinalizarCompra() {
  const { productos, lineas, usuario, cargando, recargar } = useTienda();
  const [modal, setModal] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState('');
  const [orden, setOrden] = useState(null);
  const enviando = useRef(false);
  const filas = lineas.map(l => ({ ...l, p: productos.find(p => p.codigo === l.codigo) }));
  const invalido = !filas.length || filas.some(l => !l.p || l.cantidad > l.p.stock || l.cantidad <= 0);
  const total = filas.reduce((s, l) => s + Math.round((l.p?.precio || 0) * 100) * l.cantidad, 0) / 100;
  async function comprar() {
    if (enviando.current || invalido || !usuario || usuario.rol === 'Vendedor') return;
    enviando.current = true;
    setOcupado(true); setError('');
    try {
      const respuesta = await tiendaAPI.pedir('comprar', { lineas, pagoSimulado: true });
      setOrden(respuesta); setModal(false); escribirCarrito([]);
      await recargar();
    } catch (e) { setError(e.message); }
    finally { enviando.current = false; setOcupado(false); }
  }
  return <PlantillaPagina titulo="Finalizar compra"><main className="container px-4 my-5">
    {orden ? <section className="box"><h2 className="title is-4">Compra simulada registrada</h2><p>Orden {orden.id} · {pesos(orden.total)}</p><a href="cuenta.html">Ir a mi cuenta</a></section> : cargando ? <p>Cargando…</p> : !usuario ? <a className="button" href="cuenta.html?volver=carrito">Inicia sesión para comprar</a> : usuario.rol === 'Vendedor' ? <p>Acceso restringido.</p> : <div className="columns">
      <div className="column is-two-thirds">
        <section className="box"><h2 className="title is-5">Datos del comprador</h2><p>{usuario.nombre}</p><p>{usuario.email}</p></section>
        <section className="box"><h2 className="title is-5">Cupones</h2><p>Cupones pendientes de integración.</p></section>
        <section className="box"><h2 className="title is-5">Productos</h2>{filas.map(l => <LineaCarrito key={l.codigo} {...l}/>)}{invalido && <p role="alert">Revisa el carrito y el stock disponible.</p>}</section>
        <section className="box"><h2 className="title is-5">Método de pago</h2><label className="radio"><input type="radio" checked readOnly/> Tarjeta de débito o crédito (simulación)</label><p className="help">No se solicitan datos bancarios.</p></section>
      </div><div className="column"><ResumenCompra total={total} cantidad={filas.reduce((s,l)=>s+l.cantidad,0)} disabled={invalido || ocupado} alComprar={()=>{setError('');setModal(true);}}/><a href="carrito.html">Volver al carrito</a></div>
    </div>}
    {modal && <ModalPago cerrar={()=>setModal(false)} confirmar={comprar} ocupado={ocupado} error={error}/>}
  </main></PlantillaPagina>;
}
