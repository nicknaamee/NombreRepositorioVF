import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react/pure";
import ResumenCompra from "../../src/components/organisms/ResumenCompra.jsx";
import { pesos } from "../../src/services/carrito.js";
describe("ResumenCompra", () => {
  it("muestra el total y la cantidad", () => {
    render(<ResumenCompra total={1500} cantidad={2}/>);
    expect(screen.getByText("Total: " + pesos(1500))).toBeTruthy();
    expect(screen.getByText("2 productos")).toBeTruthy();
  });
  it("permite iniciar la compra", () => {
    const comprar = jasmine.createSpy("comprar");
    render(<ResumenCompra total={500} cantidad={1} alComprar={comprar}/>);
    fireEvent.click(screen.getByText("Realizar compra"));
    expect(comprar).toHaveBeenCalledTimes(1);
  });
  it("bloquea una compra inválida", () => {
    render(<ResumenCompra total={0} cantidad={0} disabled/>);
    expect(screen.getByText("Realizar compra").disabled).toBeTrue();
  });
});
