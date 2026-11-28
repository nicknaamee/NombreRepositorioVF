import React from "react";
import Entrada from "../atoms/Entrada.jsx";

export default function CampoFormulario({
  id,
  etiqueta,
  error = "",
  errorId,
  ...props
}) {
  const mensajeId = errorId || `${id}-error`;

  return (
    <div className="field">
      <label className="label has-text-weight-normal" htmlFor={id}>
        {etiqueta}
      </label>
      <div className="control">
        <Entrada
          id={id}
          name={id}
          aria-describedby={error ? mensajeId : undefined}
          aria-invalid={Boolean(error)}
          {...props}
        />
      </div>
      {error && (
        <p className="help is-danger" aria-live="polite" id={mensajeId}>
          {error}
        </p>
      )}
    </div>
  );
}
