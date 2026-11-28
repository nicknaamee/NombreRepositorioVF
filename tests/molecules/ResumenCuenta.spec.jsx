import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react/pure";
import ResumenCuenta from "../../src/components/molecules/ResumenCuenta.jsx";

describe("ResumenCuenta", () => {
  it("muestra el nombre y valor de cada dato", () => {
    render(<ResumenCuenta datos={[["Compras", 2], ["Puntos", 0]]}/>);
    expect(screen.getByText("Compras")).toBeTruthy();
    expect(screen.getByText("2")).toBeTruthy();
    expect(screen.getByText("0")).toBeTruthy();
  });
  it("no crea tarjetas si no hay datos", () => {
    const vista = render(<ResumenCuenta datos={[]}/>);
    expect(vista.container.querySelectorAll(".resumen-cuenta").length).toBe(0);
  });
  it("actualiza el valor recibido", () => {
    const vista = render(<ResumenCuenta datos={[["Compras", 1]]}/>);
    vista.rerender(<ResumenCuenta datos={[["Compras", 3]]}/>);
    expect(screen.queryByText("1")).toBeNull();
    expect(screen.getByText("3")).toBeTruthy();
  });
});
