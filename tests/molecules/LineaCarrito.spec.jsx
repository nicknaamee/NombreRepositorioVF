import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react/pure";
import LineaCarrito from "../../src/components/molecules/LineaCarrito.jsx";
import { iniciales } from "../../src/services/semilla.js";
import { pesos } from "../../src/services/carrito.js";
const producto = iniciales[0];
describe("LineaCarrito", () => {
  it("muestra imagen, cantidad y subtotal", () => {
    render(<LineaCarrito p={producto} codigo="FOC01" cantidad={2}/>);
    expect(screen.getByRole("img", { name: producto.nombre }).getAttribute("src")).toBe(producto.imagen);
    expect(screen.getByText("Cantidad: 2")).toBeTruthy();
    expect(screen.getByText("Subtotal: " + pesos(2000))).toBeTruthy();
  });
  it("permite aumentar y quitar unidades", () => {
    const cambiar = jasmine.createSpy("cambiar");
    render(<LineaCarrito p={producto} codigo="FOC01" cantidad={1} cambiar={cambiar}/>);
    fireEvent.click(screen.getByRole("button", { name: "Sumar FOC01" }));
    expect(cambiar).toHaveBeenCalledWith(producto, 2);
    fireEvent.click(screen.getByText("Quitar"));
    expect(cambiar).toHaveBeenCalledWith({ codigo: "FOC01", stock: 0 }, 0);
  });
  it("impide sumar un producto no disponible", () => {
    render(<LineaCarrito codigo="FOC01" cantidad={1} cambiar={()=>{}}/>);
    expect(screen.getByText("Ya no disponible")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Sumar FOC01" }).disabled).toBeTrue();
  });
});
