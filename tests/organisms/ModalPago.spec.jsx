import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react/pure";
import ModalPago from "../../src/components/organisms/ModalPago.jsx";

describe("ModalPago", () => {
  it("advierte que no existe un cobro real", () => {
    render(<ModalPago/>);
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByText(/esta es una página falsa/)).toBeTruthy();
    expect(screen.getByText(/No se realizará ningún cobro/)).toBeTruthy();
  });
  it("permite confirmar o cancelar", () => {
    const cerrar = jasmine.createSpy("cerrar");
    const confirmar = jasmine.createSpy("confirmar");
    render(<ModalPago cerrar={cerrar} confirmar={confirmar}/>);
    fireEvent.click(screen.getByText("Cancelar"));
    fireEvent.click(screen.getByText("Confirmar simulación"));
    expect(cerrar).toHaveBeenCalledTimes(1);
    expect(confirmar).toHaveBeenCalledTimes(1);
  });
  it("bloquea acciones mientras registra y muestra errores", () => {
    render(<ModalPago ocupado error="Sin conexión"/>);
    expect(screen.getByText("Cancelar").disabled).toBeTrue();
    expect(screen.getByText("Registrando…").disabled).toBeTrue();
    expect(screen.getByRole("alert").textContent).toBe("Sin conexión");
  });
});
