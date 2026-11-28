import React, { useState, useEffect } from "react";
import PlantillaPagina from "../templates/PlantillaPagina.jsx";
import FormularioTienda from "../organisms/FormularioTienda.jsx";
import { pesos } from "../../services/carrito.js";
import ResumenCuenta from "../molecules/ResumenCuenta.jsx";
import PanelAdministracion from "../organisms/PanelAdministracion.jsx";
import { tiendaAPI } from "../../services/api.js";
import { useTienda } from "../../context/TiendaContext.jsx";
export default function Cuenta() {
  const { usuario, cargando } = useTienda();
  const [ordenes, setOrdenes] = useState(null);
  const [errorOrdenes, setErrorOrdenes] = useState("");
  useEffect(() => {
    if (!usuario || usuario.rol !== "Cliente") return;
    let activo = true;
    setOrdenes(null);
    setErrorOrdenes("");
    async function cargarOrdenes() {
      try {
        const datos = await tiendaAPI.pedir("misOrdenes");
        if (activo) setOrdenes(datos);
      } catch (e) {
        if (activo) setErrorOrdenes(e.message);
      }
    }
    cargarOrdenes();
    return () => { activo = false; };
  }, [usuario]);
  const q = new URLSearchParams(location.search),
    registro = q.has("registro"),
    volver = q.get("volver") === "carrito" ? "carrito.html" : "cuenta.html";
  async function enviar(d) {
    await tiendaAPI.pedir(registro ? "registro" : "login", d);
    location.assign(volver);
  }
  return (
    <PlantillaPagina
      titulo={usuario ? "Mi cuenta" : registro ? "Registro" : "Iniciar sesión"}
    >
      <main className={`container px-4 my-5 ${usuario ? "perfil-cuenta" : "zona-estrecha"}`}>
        <section className="box">
          <p className="marca">{usuario ? "Mis datos" : registro ? "Crear cuenta" : "Ingresar"}</p>
          {cargando ? (
            <p>Cargando…</p>
          ) : usuario ? (
            <>
              <h2 className="title is-4">{usuario.nombre}</h2>
              {usuario.nombre !== usuario.rol && <p>{usuario.rol}</p>}
              {usuario.email && <p>{usuario.email}</p>}
            </>
          ) : (
            <>
              <FormularioTienda
                tipo={registro ? "cuenta" : "login"}
                alEnviar={enviar}
                boton={registro ? "Crear cuenta" : "Ingresar"}
              />
              <p className="mt-4">
                <a
                  href={
                    "cuenta.html?" +
                    (registro ? "" : "registro=1&") +
                    (q.get("volver") === "carrito" ? "volver=carrito" : "")
                  }
                >
                  {registro ? "Ya tengo cuenta" : "Crear una cuenta"}
                </a>
              </p>
            </>
          )}
        </section>
        {usuario && usuario.rol !== "Cliente" && <PanelAdministracion usuario={usuario} />}
        {usuario?.rol === "Cliente" && <>
          <ResumenCuenta datos={[["Cupones disponibles", "No habilitados"], ["Puntos acumulados", "No habilitados"], ["Compras realizadas", ordenes?.length ?? "—"], ["Total de compras", ordenes ? pesos(ordenes.reduce((s, o) => s + Number(o.total), 0)) : "—"]]} />
          <section className="box">
            <h2 className="titulo-perfil">Estado de mis pedidos</h2>
            <p>Registrados: {ordenes?.length ?? "—"}</p>
            <p className="help">Seguimiento de envíos pendiente de integración.</p>
          </section>
          <section className="box">
            <h2 className="titulo-perfil">Historial de compras</h2>
            {errorOrdenes ? <p role="alert">{errorOrdenes}</p> : !ordenes ? <p>Cargando compras…</p> : !ordenes.length ? <p>Aún no tienes compras realizadas.</p> : ordenes.map(o => (
              <article className="registro py-3" key={o.id}>
                <p><strong>{new Date(o.fecha).toLocaleDateString("es-CL")}</strong> · {pesos(o.total)}</p>
                <p className="help">Orden {o.id} · Compra simulada</p>
                {(o.lineas || []).map(l => <p key={l.codigo}>{l.nombre} × {l.cantidad} · {pesos(l.precio * l.cantidad)}</p>)}
              </article>
            ))}
          </section>
        </>}
      </main>
    </PlantillaPagina>
  );
}
