import React from "react";
import { screen, fireEvent } from "@testing-library/react/pure";
import { montar } from "../tienda-util.jsx";
import Carrito from "../../src/components/pages/Carrito.jsx";
import { tiendaAPI } from "../../src/services/api.js";
const lineas = [{ codigo: "MEM02", cantidad: 2 }];
describe("Carrito", () => {
  it("muestra la foto y subtotal de la foca", () => {
    montar(<Carrito />, { lineas: [{ codigo: "FOC01", cantidad: 2 }] });
    expect(screen.getByRole("img", { name: "Foto de foca" }).getAttribute("src")).toBe("img/foca.jpeg");
    expect(screen.getByText(/Subtotal:/)).toBeTruthy();
    expect(screen.getByText("Cantidad: 2")).toBeTruthy();
  });
  it("muestra el estado vacío", () => {
    montar(<Carrito />);
    expect(screen.getByText("El carrito está vacío.")).toBeTruthy();
  });
  it("conserva la vuelta al carrito al pedir acceso", () => {
    montar(<Carrito />, { lineas });
    expect(screen.getByText("Inicia sesión para comprar").href).toContain(
      "volver=carrito",
    );
  });
});
