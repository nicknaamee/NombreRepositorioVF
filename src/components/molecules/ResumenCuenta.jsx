import React from 'react';
export default function ResumenCuenta({ datos }) {
  return <div className="columns is-multiline">{datos.map(([titulo, valor]) => (
    <div className="column is-half-tablet is-one-quarter-desktop" key={titulo}>
      <div className="box resumen-cuenta"><p>{titulo}</p><strong>{valor}</strong></div>
    </div>
  ))}</div>;
}
