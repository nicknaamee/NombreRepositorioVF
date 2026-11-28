import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react/pure";
import Presentacion from "../../src/components/organisms/Presentacion.jsx";

describe("Presentacion", () => {
  it("conserva el texto de presentación original", () => {
    render(<Presentacion />);
    expect(screen.getByText("Un descanso antes de la próxima entrega").textContent).toBe(
      "Un descanso antes de la próxima entrega",
    );
  });

  it("conserva el GIF y su texto alternativo originales", () => {
    render(<Presentacion />);
    expect(
      screen
        .getByRole("img", { name: "GIF de una ardilla" })
        .getAttribute("src"),
    ).toBe("https://i.pinimg.com/originals/49/42/a0/4942a0dc5df77d35872e9ea81e3fdbd5.gif");
  });

  it("mantiene la presentación centrada y el borde de la imagen", () => {
    const { container } = render(<Presentacion />);
    expect(
      container.firstElementChild.classList.contains("presentacion"),
    ).toBeTrue();
    expect(
      container.firstElementChild.classList.contains("has-text-centered"),
    ).toBeTrue();
    expect(
      screen.getByRole("img").classList.contains("borde-curvo"),
    ).toBeTrue();
  });
});
