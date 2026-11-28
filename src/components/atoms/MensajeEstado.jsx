import React from 'react';

export default function MensajeEstado({ children, error = false }) {
    return <p role={error ? 'alert' : 'status'} className={error ? 'help is-danger' : ''}>{children}</p>;
}
