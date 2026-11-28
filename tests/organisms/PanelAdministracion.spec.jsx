import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react/pure";
import PanelAdministracion from "../../src/components/organisms/PanelAdministracion.jsx";
import { tiendaAPI } from "../../src/services/api.js";
import { pesos } from "../../src/services/carrito.js";
describe("PanelAdministracion", () => {
  it("consulta estadísticas y accesos del administrador", async () => {
    const api = spyOn(tiendaAPI, "pedir").and.callFake(async accion => accion === "ordenes" ? [{ total: 1500 }] : []);
    render(<PanelAdministracion usuario={{ rol: "Administrador" }}/>);
    await screen.findByText("Ventas simuladas");
    expect(screen.getByText(pesos(1500))).toBeTruthy();
    expect(api).toHaveBeenCalledWith("usuarios");
    expect(screen.getByText("Gestionar usuarios")).toBeTruthy();
  });
  it("no consulta usuarios para el vendedor", async () => {
    const api = spyOn(tiendaAPI, "pedir").and.resolveTo([]);
    render(<PanelAdministracion usuario={{ rol: "Vendedor" }}/>);
    await screen.findByText("Productos registrados");
    expect(api).not.toHaveBeenCalledWith("usuarios");
    expect(screen.queryByText("Gestionar usuarios")).toBeNull();
  });
  it("informa un error de la API", async () => {
    spyOn(tiendaAPI, "pedir").and.rejectWith(Error("Sin conexión"));
    render(<PanelAdministracion usuario={{ rol: "Administrador" }}/>);
    expect((await screen.findByRole("alert")).textContent).toBe("Sin conexión");
  });
});
