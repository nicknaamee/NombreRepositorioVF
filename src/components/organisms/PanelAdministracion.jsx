import React, { useEffect, useState } from 'react';
import ResumenCuenta from '../molecules/ResumenCuenta.jsx';
import { tiendaAPI } from '../../services/api.js';
import { pesos } from '../../services/carrito.js';
export default function PanelAdministracion({ usuario }) {
  const admin = usuario.rol === 'Administrador';
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let activo = true;
    async function cargar() {
      try {
        const [productos, ordenes, usuarios] = await Promise.all([
          tiendaAPI.pedir('catalogo'), tiendaAPI.pedir('ordenes'),
          admin ? tiendaAPI.pedir('usuarios') : Promise.resolve([])
        ]);
        if (activo) setDatos({ productos, ordenes, usuarios });
      } catch (e) { if (activo) setError(e.message); }
    }
    cargar();
    return () => { activo = false; };
  }, [admin, usuario.id]);
  const accesos = admin ? ['Productos', 'Usuarios', 'Órdenes', 'Mensajes'] : ['Productos', 'Órdenes'];
  return <>
    <h2 className="titulo-perfil mb-3">Resumen de la tienda</h2>
    {error ? <p role="alert">{error}</p> : !datos ? <p>Cargando…</p> : <ResumenCuenta datos={[
      ['Productos registrados', datos.productos.length],
      ...(admin ? [['Usuarios registrados', datos.usuarios.length]] : []),
      ['Órdenes registradas', datos.ordenes.length],
      ['Ventas simuladas', pesos(datos.ordenes.reduce((s, o) => s + Number(o.total), 0))]
    ]}/>}
    <section className="box"><h2 className="titulo-perfil">Accesos rápidos</h2>
      <div className="buttons mt-3">{accesos.map(v => <a key={v} className="button is-light" href={'admin.html?vista=' + encodeURIComponent(v)}>{admin ? 'Gestionar ' : 'Consultar '}{v.toLowerCase()}</a>)}</div>
      {admin && <p className="help">Gestión de cupones pendiente de integración.</p>}
    </section>
  </>;
}
