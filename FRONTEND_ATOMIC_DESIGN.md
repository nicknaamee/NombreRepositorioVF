# Frontend - Entrega 3

## Ejecutar

1. npm install (genera package-lock.json actualizado; subirlo al repositorio).
2. Copiar .env.example a .env.
3. npm run dev.
4. npm run build y npm run test:dom.

El modo local conserva el servidor anterior para probar las vistas. Para probar Spring Boot cambiar VITE_API_MODO=rest y reiniciar Vite. No guardar secretos en variables VITE_.

## Organización

- atoms: botones, entradas, selectores, imágenes y mensajes de estado.
- molecules: campos de formulario, fichas y menú de administración.
- organisms: catálogo, navegación y formularios.
- templates: plantilla compartida.
- pages: vistas de la tienda.
- context: estado compartido, carga y errores.
- services: api.js conecta las acciones existentes con REST; restClient.js configura Axios; apiLocal.js conserva la API anterior.

## Contrato REST propuesto (pendiente de confirmar con backend)

Base: http://localhost:8080/api/v1. JSON y JWT Bearer para rutas protegidas. Las listas deben devolver arrays directos. No se ha comprobado contra Spring Boot.

| Acción | Método y ruta | Datos / respuesta |
|---|---|---|
| Catálogo | GET /productos | Lista con codigo (texto), nombre, descripcion, precio, stock, critico, categoria (texto), imagen |
| Sesión | GET /auth/me | Usuario con id, nombre, rol |
| Login | POST /auth/login | email, clave; devuelve token y usuario |
| Registro | POST /auth/registro | Datos de formulario; devuelve token y usuario |
| Productos | POST /productos; PUT y DELETE /productos/{codigo} | Administrador; código como identificador provisional |
| Usuarios | GET y POST /usuarios; PUT y DELETE /usuarios/{id} | Administrador |
| Órdenes | GET /ordenes | Administrador y vendedor; lista con id, cliente, fecha, lineas y total |
| Compra | POST /ordenes | lineas con codigo y cantidad; devuelve id y total |
| Contacto | POST /mensajes | nombre, email, asunto, mensaje |
| Mensajes | GET /mensajes | Administrador |

Roles esperados: Administrador, Vendedor, Cliente. Confirmar nombres, tipos, identificadores, códigos HTTP, registro con JWT y CORS con el equipo. El cierre de sesión REST elimina el token local; acordar revocación en servidor si corresponde. El detalle de producto y orden usa la información de las listas actuales. Categorías siguen siendo estáticas hasta acordar su API. La autorización real debe implementarse en Spring Security, no solo en la navegación.

Referencia de clase: Llamado de apis (Axios, baseURL, timeout, JSON, estados de carga) y API Age (rutas versionadas y métodos HTTP).

## Actualización visual de la tienda de memes

- `LineaCarrito.jsx` reutiliza Imagen y Boton para mostrar cada producto, cantidad y subtotal.
- Inicio muestra una campaña de cierre de semestre; no aplica descuentos automáticos.
- Las cuatro imágenes nuevas están en `public/img/`. Los productos de ejemplo se agregaron a `semilla.js` para bases locales nuevas. Si ya existe una base local, se pueden crear los productos desde Administración usando las rutas `img/leon.webp`, `img/ornitorrinco.webp`, `img/pensativo.webp` e `img/pop.webp`. No se borra ni modifica una base existente. Para Spring Boot, registrar los productos y sus imágenes en el backend.
- El GIF de la ardilla y el video usan enlaces externos y requieren conexión a internet.
- Se mantiene Axios y la configuración REST previa. Los endpoints todavía deben confirmarse.

## Perfil y coordinación
Encabezado y Cuenta conservan Bulma y la tipografía original. El historial local consulta únicamente las órdenes de la sesión autenticada. Para Spring Boot se propone GET /api/v1/ordenes/mis-ordenes con JWT y respuesta de lista de órdenes (id, fecha, total, lineas con codigo, nombre, precio, cantidad). El servidor debe identificar al cliente por el token, no por un ID enviado por React. Confirmar ruta y campos con Backend. Cupones, puntos y seguimiento de envíos quedan sin habilitar hasta definir sus reglas y endpoints. No se simulan saldos ni estados.

### Finalización de compra y panel de administración

`finalizar.html` muestra el resumen y confirma mediante un modal, sin solicitar datos bancarios. La API local registra la orden en su almacenamiento existente, marca `pagoSimulado: true` y descuenta stock. El carrito se vacía después de una respuesta exitosa. Para Spring Boot se propone POST `/ordenes` con `{lineas: [{codigo, cantidad}], pagoSimulado: true}` y respuesta con `id`, `total`, `fecha` y `lineas`. GET `/ordenes/mis-ordenes` devuelve únicamente las órdenes del usuario autenticado. Confirmar DTO, permisos, validación de stock y precios, transacción e idempotencia con backend.

El panel usa `catalogo`, `ordenes` y (solo administrador) `usuarios`, mediante el adaptador existente: fetch local y Axios en modo REST. No hay estadísticas inventadas. Cupones, puntos y estados de envío siguen pendientes de contrato y lógica del backend; no se aplican descuentos ficticios. No existe integración bancaria.
