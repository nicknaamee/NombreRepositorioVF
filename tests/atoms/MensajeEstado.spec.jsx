import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react/pure";
import MensajeEstado from "../../src/components/atoms/MensajeEstado.jsx";

describe("MensajeEstado", () => {
  it("muestra un mensaje de carga", () => {
    render(<MensajeEstado>Cargando</MensajeEstado>);
    expect(screen.getByRole("status").textContent).toBe("Cargando");
  });
  it("identifica un error como alerta", () => {
    render(<MensajeEstado error>Error de conexión</MensajeEstado>);
    expect(screen.getByRole("alert").classList.contains("is-danger")).toBeTrue();
  });
  it("actualiza el mensaje al cambiar su estado", () => {
    const vista = render(<MensajeEstado error>Error</MensajeEstado>);
    vista.rerender(<MensajeEstado>Listo</MensajeEstado>);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("status").textContent).toBe("Listo");
  });
});
