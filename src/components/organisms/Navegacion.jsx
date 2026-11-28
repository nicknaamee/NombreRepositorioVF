import React from "react";
import { useTienda } from "../../context/TiendaContext.jsx";
export default function Navegacion() {
  const { usuario } = useTienda();
  const enlaces = [
    ["Inicio", "index.html"],
    ["Contacto", "contacto.html"],
    ["Zona segura", "pag2.html"],
    ["Tienda", "tienda.html"],
    ["Nosotros", "info.html"],
    ["Blog", "info.html?blog="],
  ];
  if (usuario && usuario.rol !== "Cliente")
    enlaces.push(["Administración", "admin.html"]);
  return (
    <nav aria-label="Principal" className="box p-0 mt-4 barra-navegacion">
      <div className="is-flex is-flex-wrap-wrap has-text-centered">
        {enlaces
          .filter(
            ([t, h]) => usuario?.rol !== "Vendedor" || ["tienda.html", "cuenta.html", "admin.html"].includes(h),
          )
          .map(([t, h]) => (
            <a href={h} key={h} className="p-3 enlace-menu">
              {t}
            </a>
          ))}
      </div>
    </nav>
  );
}
