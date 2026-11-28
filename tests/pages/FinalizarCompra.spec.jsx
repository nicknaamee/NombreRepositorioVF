import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react/pure";
import FinalizarCompra from "../../src/components/pages/FinalizarCompra.jsx";
import { montar } from "../tienda-util.jsx";
import { tiendaAPI } from "../../src/services/api.js";
const lineas = [{ codigo: "MEM02", cantidad: 1 }];
const usuario = { rol: "Cliente", nombre: "Ana", email: "ana@example.com" };
describe("FinalizarCompra", () => {
  it("solicita iniciar sesión antes de comprar", () => {
    montar(<FinalizarCompra/>, { lineas });
    expect(screen.getByText("Inicia sesión para comprar").getAttribute("href")).toContain("cuenta.html");
  });
  it("registra la compra y limpia el carrito al confirmar", async () => {
    const api = spyOn(tiendaAPI, "pedir").and.resolveTo({ id: "demo", total: 500 });
    montar(<FinalizarCompra/>, { lineas, usuario });
    fireEvent.click(screen.getByText("Realizar compra"));
    expect(api).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText("Confirmar simulación"));
    await screen.findByText("Compra simulada registrada");
    expect(api).toHaveBeenCalledWith("comprar", { lineas, pagoSimulado: true });
    expect(localStorage.setItem).toHaveBeenCalledWith("tienda.carrito.v1", "[]");
  });
  it("conserva el carrito si falla la compra", async () => {
    spyOn(tiendaAPI, "pedir").and.rejectWith(Error("Stock insuficiente"));
    montar(<FinalizarCompra/>, { lineas, usuario });
    fireEvent.click(screen.getByText("Realizar compra"));
    fireEvent.click(screen.getByText("Confirmar simulación"));
    expect((await screen.findByRole("alert")).textContent).toBe("Stock insuficiente");
    expect(localStorage.setItem).not.toHaveBeenCalled();
  });
});
