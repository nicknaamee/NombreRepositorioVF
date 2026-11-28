import React, { useState } from "react";
import PlantillaPagina from "../templates/PlantillaPagina.jsx";
import LineaCarrito from "../molecules/LineaCarrito.jsx";
import Boton from "../atoms/Boton.jsx";
import { useTienda } from "../../context/TiendaContext.jsx";
import { ajustar, escribirCarrito, pesos } from "../../services/carrito.js";
import { tiendaAPI } from "../../services/api.js";
export default function Carrito() {
  const { productos, lineas, usuario, cargando, recargar } = useTienda(),
    [aviso, setAviso] = useState("");
  const filas = lineas.map((l) => ({
    ...l,
    p: productos.find((x) => x.codigo === l.codigo),
  }));
  const invalido = filas.some((l) => !l.p || l.cantidad > l.p.stock);
  const total =
    filas.reduce(
      (acc, l) => acc + Math.round((l.p?.precio || 0) * 100) * l.cantidad,
      0,
    ) / 100;
  function cambiar(p, c) {
    try {
      ajustar(p, c);
      setAviso("");
    } catch (e) {
      setAviso(e.message);
    }
  }
  return (
    <PlantillaPagina titulo="Carrito">
      <main className="container is-max-tablet px-4 my-5">
        <section className="box">
          {usuario?.rol === "Vendedor" ? (
            <p>Tu perfil solo consulta productos y órdenes.</p>
          ) : cargando ? (
            <p>Cargando…</p>
          ) : !filas.length ? (
            <p>El carrito está vacío.</p>
          ) : (
            <>
              {filas.map(({ p, codigo, cantidad }) => (
                <LineaCarrito key={codigo} p={p} codigo={codigo} cantidad={cantidad} cambiar={cambiar} />
              ))}
              <p className="title is-5">Total: {pesos(total)}</p>
              {invalido && (
                <p className="help is-danger">
                  Revisa las cantidades o quita los productos agotados.
                </p>
              )}
              {usuario ? (
                invalido ? <Boton disabled>Finalizar compra</Boton> : <a className="button is-success" href="finalizar.html">Finalizar compra</a>
              ) : (
                <a className="button" href="cuenta.html?volver=carrito">
                  Inicia sesión para comprar
                </a>
              )}
              <p className="help">Pedido de demostración, sin cobro.</p>
            </>
          )}
          {aviso && <p role="alert">{aviso}</p>}
          <p className="mt-4">
            <a href="tienda.html">Volver a la tienda</a>
          </p>
        </section>
      </main>
    </PlantillaPagina>
  );
}
