# Pulso Abierto

Aplicación web responsive para consultar criptomonedas mediante CoinGecko. Permite buscar activos, consultar precios y datos de mercado, abrir el detalle de cada activo y guardar favoritos entre vistas y recargas.

## Tecnologías
- React y TypeScript
- Vite y React Router
- Zustand con persistencia en localStorage
- Zod
- Vitest y React Testing Library
- CoinGecko API

## Instalación
Requisitos: Node.js 20 o superior y npm.

```bash
npm install
npm run dev
```

## Comandos
```bash
npm run dev
npm run test
npm run build
npm run preview
```
No se define un script `lint`.

## Uso
1. Ejecutar `npm run dev`.
2. Buscar una criptomoneda y seleccionar moneda USD, EUR o ARS.
3. Abrir el detalle desde el nombre del resultado.
4. Marcar favoritos; se guardan en localStorage bajo `pulso-abierto-favorites`.
5. Volver al listado con el enlace de navegación.

## Variables de entorno
No se utilizan variables de entorno. La URL de CoinGecko está en `src/services/coins.ts`. Si se agregan variables de Vite en el futuro, deben usar el prefijo `VITE_` y no contener secretos.

## Mejora de mantenibilidad
- **Problema:** `SearchPage` tenía un efecto que volvía a establecer el estado `empty` cuando la consulta terminaba sin resultados. `runSearch` ya asignaba ese estado, duplicando la responsabilidad.
- **Cambio:** se eliminó el efecto redundante y su import, manteniendo la asignación del estado en `runSearch`.
- **Regresión:** los tests y el build quedan pendientes de ejecución por un problema de dependencia nativa de Rollup en el entorno de preparación. También se verificará manualmente el estado vacío.

## Despliegue en Vercel
Configurar Build Command `npm run build`, Output Directory `dist` e Install Command `npm install`. Se incluye `vercel.json` para reescribir rutas de React Router hacia `index.html`.

**URL de Vercel:** pendiente de despliegue.

## Verificación final
Fecha de publicación en GitHub: 11/12/2026.

| Comprobación | Estado |
|---|---|
| Código fuente y .gitignore | Publicados en GitHub |
| `npm run test` | Pendiente: falta `@rollup/rollup-linux-x64-gnu` en el entorno de preparación |
| `npm run lint` | No aplica: no existe script |
| `npm run build` | Pendiente: bloqueado por dependencia nativa de Rollup |
| `npm run preview` | Pendiente de build |
| Vercel y siete comprobaciones públicas | Pendiente de URL y pruebas en producción |

Repositorio: https://github.com/Nicolas-015/pulso-abierto\n\nPruebas públicas requeridas: carga, API, navegación a detalle, recarga directa de detalle, favoritos tras recargar, validación y envío del formulario, y diseño responsive.
