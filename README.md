# Rifasur — frontend demostrativo

Interfaz visual para explorar la experiencia pública de una rifa y sus apartados administrativos. Está construida con React y Vite.

## Iniciar localmente

```sh
npm install
npm run dev
```

En Windows también puedes ejecutar los comandos con `npm.cmd`.

## Verificaciones

```sh
npm run build
npm run lint
```

## Alcance actual

- `/` muestra el inicio público y `/participar` contiene la consulta de disponibilidad, selección de hasta cinco números y formulario de contacto.
- El panel usa páginas independientes: `/admin`, `/admin/solicitudes`, `/admin/premios`, `/admin/sorteo`, `/admin/configuracion`, `/admin/historial`, `/admin/auditoria` y `/admin/usuarios`.
- La interfaz sigue Atomic Design: `src/components/atoms`, `molecules`, `organisms`, `src/templates` y `src/pages`.
- Los números, solicitudes, métricas y personas del dashboard son datos ficticios. Las interacciones no crean reservas, no guardan cambios y no procesan pagos.
- No hay autenticación ni conexión con backend; el acceso administrativo es solo una vista de demostración.
- El valor, los premios, los datos de pago, WhatsApp y la fecha se deben configurar con datos reales al integrar los servicios.
