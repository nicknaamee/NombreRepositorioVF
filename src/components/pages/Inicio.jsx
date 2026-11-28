import React from "react";
import CatalogoProductos from "../organisms/CatalogoProductos.jsx";
import PlantillaPagina from "../templates/PlantillaPagina.jsx";
import Presentacion from "../organisms/Presentacion.jsx";
import FormularioSugerencias from "../organisms/FormularioSugerencias.jsx";
import Imagen from "../atoms/Imagen.jsx";
import MensajeEstado from "../atoms/MensajeEstado.jsx";
import { useTienda } from "../../context/TiendaContext.jsx";
export default function Inicio() {
  const { productos, cargando, error } = useTienda();
  const memes = productos.filter(p => (p.categoria === "Tarjetas" || p.categoria === "Memes") || p.codigo === "FOC01");
  return (
    <PlantillaPagina>
      <main className="container is-max-desktop px-4 my-5">
        <section className="box oferta-semestre">
          <div className="columns is-vcentered">
            <div className="column">
              <p className="tag is-warning is-light mb-3">Especial estudiantes</p>
              <h2 className="title is-2">Ofertas por cierre de semestre</h2>
              <p className="subtitle is-5">El león salió a salvar el semestre.</p>
              <a className="button is-primary" href="tienda.html">Ver tienda</a>
            </div>
            <div className="column is-two-fifths">
              <Imagen src="img/leon.webp" alt="El león salió a salvar el semestre" className="imagen-oferta" />
            </div>
          </div>
        </section>
        <section className="my-5">
          <h2 className="title is-4">Nuestro catálogo</h2>
          {cargando ? <MensajeEstado>Cargando productos…</MensajeEstado> : error ? <MensajeEstado error>No se pudieron cargar los productos.</MensajeEstado> : <CatalogoProductos productos={(memes.length ? memes : productos).slice(0, 6)} />}
          <a href="tienda.html">Ver todos los productos</a>
        </section>
        <div className="columns is-vcentered">
          <div className="column"><Presentacion /></div>
          <div className="column"><FormularioSugerencias /></div>
        </div>
        <a href="buzonsugerencias.html" title="Ver basurero" className="button is-light">🗑️ Ver buzón</a>
      </main>
    </PlantillaPagina>
  );
}
