import api from './restClient.js';
import { apiLocal } from './apiLocal.js';

const modo = import.meta.env?.VITE_API_MODO || 'local';
const claveToken = 'tienda.jwt';

async function pedirRest(accion, datos) {
    const token = sessionStorage.getItem(claveToken);
    const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
    const codigo = encodeURIComponent(datos.codigo || '');
    const id = encodeURIComponent(datos.id || '');
    let respuesta;
    switch (accion) {
        case 'catalogo': respuesta = await api.get('/productos', config); break;
        case 'sesion':
            if (!token) return null;
            respuesta = await api.get('/auth/me', config); break;
        case 'login':
        case 'registro': {
            const { email, clave } = datos;
            const cuerpo = accion === 'login' ? { email, clave } : { ...datos, rol: 'Cliente' };
            respuesta = await api.post(`/auth/${accion}`, cuerpo);
            if (!respuesta.data?.token) throw Error('El servidor no entregó el token de sesión.');
            sessionStorage.setItem(claveToken, respuesta.data.token);
            return respuesta.data.usuario;
        }
        case 'salir': sessionStorage.removeItem(claveToken); return true;
        case 'usuarios': respuesta = await api.get('/usuarios', config); break;
        case 'misOrdenes': respuesta = await api.get('/ordenes/mis-ordenes', config); break;
        case 'ordenes': respuesta = await api.get('/ordenes', config); break;
        case 'mensajes': respuesta = await api.get('/mensajes', config); break;
        case 'contacto': respuesta = await api.post('/mensajes', datos, config); break;
        case 'comprar': respuesta = await api.post('/ordenes', datos, config); break;
        case 'producto': {
            const { editar, ...producto } = datos;
            respuesta = editar ? await api.put(`/productos/${codigo}`, producto, config) : await api.post('/productos', producto, config);
            break;
        }
        case 'usuario': {
            const { editar, confirmacion, ...usuario } = datos;
            respuesta = id ? await api.put(`/usuarios/${id}`, usuario, config) : await api.post('/usuarios', usuario, config);
            break;
        }
        case 'borrarProducto': respuesta = await api.delete(`/productos/${codigo}`, config); break;
        case 'borrarUsuario': respuesta = await api.delete(`/usuarios/${id}`, config); break;
        default: throw Error('Solicitud desconocida.');
    }
    return respuesta.data;
}

export const tiendaAPI = {
    async pedir(accion, datos = {}) {
        if (modo === 'local') return apiLocal.pedir(accion, datos);
        try {
            return await pedirRest(accion, datos);
        } catch (error) {
            if (error.response?.status === 401 && accion === 'sesion') {
                sessionStorage.removeItem(claveToken);
                return null;
            }
            throw Error(error.response?.data?.mensaje || error.response?.data?.error || error.message);
        }
    },
};
