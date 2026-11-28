import React, { useEffect, useRef } from 'react';
import Boton from '../atoms/Boton.jsx';
import Imagen from '../atoms/Imagen.jsx';
export default function ModalPago({ cerrar, confirmar, ocupado, error }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return <div className="modal is-active" role="dialog" aria-modal="true" aria-labelledby="titulo-pago" onKeyDown={e => { if (e.key === 'Escape' && !ocupado) cerrar(); }}>
    <div className="modal-background"/>
    <div className="modal-content box has-text-centered">
      <Imagen src="img/ornitorrinco.webp" alt="Perry" className="foto-carrito" />
      <h2 id="titulo-pago" className="title is-4">Ey, ey, ey, ey... esta es una página falsa</h2>
      <p className="mb-4">No se realizará ningún cobro. Puedes registrar una compra simulada.</p>
      {error && <p role="alert" className="notification is-danger">{error}</p>}
      <div className="buttons is-centered">
        <Boton ref={ref} disabled={ocupado} onClick={cerrar}>Cancelar</Boton>
        <Boton className="is-success" disabled={ocupado} onClick={confirmar}>{ocupado ? 'Registrando…' : 'Confirmar simulación'}</Boton>
      </div>
    </div>
  </div>;
}
