import React from "react";
import Imagen from "../atoms/Imagen.jsx";
export default function Presentacion() {
  return (
    <section className="box presentacion has-text-centered">
      <p className="title is-5">Un descanso antes de la próxima entrega</p>
      <Imagen src="https://i.pinimg.com/originals/49/42/a0/4942a0dc5df77d35872e9ea81e3fdbd5.gif" alt="GIF de una ardilla" className="borde-curvo gif-ardilla" />
    </section>
  );
}
