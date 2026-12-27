# AgroCycle Chile & Monitor Geomagnético NASA
- **Orden:** 1
- **Categoría:** Ciencia y Datos Abiertos
- **Estado:** Demo activa en vivo
- **Demo:** https://workers.dev
- **Repositorio:** https://github.com
- **Resumen:** Ecosistema ligero de observación climática, agrícola y geomagnética en tiempo real conectado a telemetría abierta oficial de la NASA (DONKI), diseñado bajo principios de bajo cómputo.
- **Impacto y utilidad:** Democratiza el acceso a datos científicos y alertas espaciales/climáticas sin requerir servidores costosos ni consumir recursos en dispositivos modestos.
- **Límites conocidos:** Depende de la disponibilidad y cuota horaria de la clave pública DEMO_KEY de NASA; no reemplaza sistemas oficiales de alerta temprana civil.
- **Casos borde probados:** Manejo de respuestas vacías cuando el campo geomagnético está estable (sin tormentas Kp mayores) y caché de 1 hora en el borde para evitar saturar la API.
