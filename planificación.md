# EcoConecta – Planificación técnica

## 1. ¿Es viable para una hackathon?

**Sí, sigue siendo viable**, aunque el alcance creció (cuentas de usuario, registro de centros, mapa interactivo, buscador por sinónimos). Para caber en una hackathon hay que simplificar la ejecución de cada pieza, no eliminarlas. En el tiempo típico de una hackathon (24–48h) lo realista es:

- Web app con buscador simple (por tipo de residuo, con sinónimos básicos, y/o ubicación).
- Registro/login simple de usuario (nombre, correo, celular, distrito, contraseña, tipo: persona/colegio/empresa/industria) — auth básica con email+contraseña, sin verificación de correo real.
- Mapa interactivo con Leaflet + OpenStreetMap (gratis, sin API key) mostrando los centros como pines.
- Formulario de registro de centros abierto al público, guardado con estado `pendiente`, y una vista simple de "aprobar" para el equipo organizador (no un panel de administración completo).
- Base de datos pequeña y curada de centros de reciclaje/recicladores (20–50 registros reales o simulados), con fotos de stock/placeholder.
- Resultados ordenados por cercanía (fórmula haversine sobre lat/long) y por nivel de plan (destacado primero).
- Ficha de cada centro: materiales que acepta, horario, ubicación, contacto, WhatsApp, fotos, servicios adicionales, botón "Cómo llegar".
- Demo con 2–3 búsquedas: "¿dónde reciclo cartón?", "tengo cuadernos", "reciclador que recoja residuos de mi negocio", más un registro de centro nuevo en vivo.

Lo que **no** es viable en el plazo de una hackathon (y hay que dejarlo como "trabajo futuro" en la presentación):
- Sistema de pagos real para el plan destacado (basta con maquetar el flujo o dejarlo como "próximamente").
- Panel de administración completo para que los centros gestionen su propio perfil (para el MVP, edición vía soporte/equipo).
- Verificación real y exhaustiva de "recicladores formales" (para el MVP: revisión manual básica antes de publicar, no un proceso legal completo).
- Buscador con NLP libre — mejor un diccionario de sinónimos curado (ej. "cuadernos" → papel) que cubra los casos de la demo, no comprensión de lenguaje natural genérica.
- Subida de fotos a un servicio de almacenamiento en la nube — para el MVP basta con URLs de imágenes (subidas a un bucket gratuito tipo Cloudinary free tier, o imágenes de stock ya alojadas).
- Notificaciones push, verificación de correo/celular, recuperación de contraseña — quedan fuera del MVP.

## 2. Qué necesitas para construir la plataforma web

No se requiere WhatsApp Business API ni ninguna API de mensajería — el contacto por WhatsApp se resuelve con un simple enlace `https://wa.me/<numero>`, sin integraciones. Lo necesario es:

1. **Frontend**: web con buscador + mapa + resultados + ficha de detalle + formularios (registro de usuario, login, registro de centro). Puede ser React/Next.js, o incluso HTML/CSS/JS plano si el tiempo es muy corto.
2. **Backend/API**: endpoints de búsqueda, autenticación básica y registro de centros. Node.js/Express, Python/FastAPI, o similar.
3. **Base de datos**: SQLite/Postgres con dos tablas principales: `usuarios` (nombre, correo, celular, distrito, contraseña hasheada, tipo) y `centros` (nombre, responsable, materiales aceptados, lat/long, horario, contacto, WhatsApp, fotos, servicios adicionales, recojo a domicilio, redes sociales, estado de verificación, plan de visibilidad).
4. **Autenticación simple**: registro con correo + contraseña (hasheada con bcrypt), sesión con cookie o JWT — sin recuperación de contraseña ni verificación de correo para el MVP.
5. **Mapa interactivo**: Leaflet + tiles de OpenStreetMap (gratis, sin API key ni facturación) para mostrar los centros como pines y centrar el mapa en la ubicación del usuario.
6. **Buscador por residuo con sinónimos**: un diccionario simple (`{"cuadernos": "papel", "botellas": "plastico", ...}`) para mapear lo que el usuario escribe al material real, sin necesidad de IA/NLP.
7. **Geolocalización del usuario**: API de geolocalización del navegador (`navigator.geolocation`) para centrar el mapa y ordenar resultados por cercanía, sin servicios externos de pago.
8. **Registro de centros con verificación**: formulario público que guarda el centro con estado `pendiente`; una vista simple (puede ser hasta una tabla en un panel interno o incluso revisión manual en la base de datos) permite pasarlo a `verificado` antes de que aparezca en las búsquedas.
9. **Fotos de los centros**: para el MVP, URLs de imágenes (subidas a un servicio gratuito tipo Cloudinary/Imgur, o imágenes de stock) — no hace falta construir un sistema de subida de archivos propio.
10. **Hosting**: Vercel/Netlify (frontend) + Render/Railway (backend), o todo junto si usas un framework full-stack (Next.js con API routes).
11. **Lógica de "plan destacado"**: un campo simple en la base de datos (`plan: "gratis" | "destacado" | "aliado" | "recomendado"`, ya implementado) que afecta el orden de aparición y muestra la etiqueta correspondiente (⭐🤝📌) en el frontend — no requiere pasarela de pago funcional para la demo, solo el dato y la etiqueta visual.

## 3. Arquitectura propuesta (MVP)

```
Usuario (navegador web)
      │
      ├── Registro / Login (opcional para buscar, requerido para registrar un centro)
      │
      ▼
Frontend (buscador + mapa interactivo + resultados + ficha de detalle + formularios)
      │
      ▼
Backend/API
   ├── Auth (registro/login de usuario, contraseña hasheada)
   ├── Búsqueda de centros
   │     ├── Traducción de sinónimos ("cuadernos" → papel)
   │     ├── Filtro por tipo de residuo, distancia, recojo a domicilio, horario
   │     ├── Ordenamiento por cercanía (haversine sobre lat/long)
   │     └── Ordenamiento/priorización por plan (destacado/aliado/recomendado)
   ├── Registro de centros (guarda con estado "pendiente")
   ├── Verificación de centros (cambia estado a "verificado" antes de publicar)
   └── Acceso a datos (BD: usuarios + centros de reciclaje)
      │
      ▼
Resultados: mapa con pines + lista (nombre, materiales, horario, ubicación,
contacto, WhatsApp, fotos, servicios, etiqueta de plan, botón "Cómo llegar")
```

## 4. Flujo de usuario mínimo

### Buscar un centro (no requiere cuenta)
1. Usuario entra a la web y busca por tipo de residuo (ej. escribe "cuadernos" o "botellas plásticas" — el buscador traduce sinónimos al material real).
2. Puede afinar con filtros: distancia, tipo de material, recojo a domicilio, horario de atención.
3. (Opcional) El navegador pide permiso de ubicación para centrar el mapa y ordenar por cercanía.
4. La plataforma muestra un mapa interactivo con pines de los centros disponibles y, debajo, la lista ordenada: primero los planes destacados/aliados/recomendados (⭐🤝📌), luego por cercanía.
5. Usuario hace clic en un centro (en el mapa o en la lista) y ve la ficha completa: dirección, horario, materiales, fotos, servicios adicionales, contacto (teléfono/WhatsApp/email) y botón "Cómo llegar" (abre Google Maps con la ruta).
6. Si el centro ofrece recojo a domicilio, el usuario lo contacta directamente por WhatsApp (`wa.me/<numero>`) o llamada.

### Crear cuenta (opcional, para registrar un centro o guardar preferencias)
1. Usuario se registra con nombre completo, correo, celular, distrito y contraseña.
2. Opcionalmente indica su tipo: persona, colegio, empresa o industria (para personalizar resultados a futuro).

### Registrar un nuevo centro de reciclaje
1. Un centro completa el formulario público: nombre, responsable, teléfono, WhatsApp, correo, dirección, ubicación en el mapa, horario, materiales que recibe, si hace recojo a domicilio, fotos y redes sociales (opcional).
2. El centro queda guardado con estado `pendiente` — no aparece todavía en las búsquedas.
3. El equipo revisa la información y lo pasa a `verificado`; recién ahí aparece en el mapa y en los resultados de búsqueda.

## 5. Modelo de datos mínimo

### Usuario

```json
{
  "id": 1,
  "nombreCompleto": "María Pérez",
  "correo": "maria@example.com",
  "celular": "+51 9XXXXXXXX",
  "distrito": "San Juan de Lurigancho",
  "passwordHash": "…",
  "tipo": "persona"
}
```

`tipo` puede ser: `"persona"`, `"colegio"`, `"empresa"` o `"industria"` (opcional, para personalizar resultados a futuro).

### Centro de reciclaje

```json
{
  "id": 1,
  "nombre": "Centro de Acopio Los Sauces",
  "responsable": "Juan Torres",
  "materiales": ["papel", "carton", "plastico"],
  "lat": -11.9998,
  "lng": -77.0092,
  "horario": "L-V 8am-5pm",
  "telefono": "+51 9XXXXXXXX",
  "whatsapp": "+51 9XXXXXXXX",
  "correo": "contacto@centrolossauces.pe",
  "direccion": "Av. Los Sauces 123, SJL",
  "recojoADomicilio": true,
  "fotos": ["https://.../foto1.jpg", "https://.../foto2.jpg"],
  "serviciosAdicionales": ["pesaje gratuito", "certificado de disposición"],
  "redesSociales": { "facebook": "…", "instagram": "…" },
  "estado": "verificado",
  "plan": "destacado"
}
```

`estado` puede ser `"pendiente"` (recién registrado, aún no visible en búsquedas) o `"verificado"` (revisado por el equipo y publicado). `plan` puede ser: `"gratis"`, `"destacado"` (⭐), `"aliado"` (🤝) o `"recomendado"` (📌) — controla tanto el orden de aparición como la etiqueta mostrada en la UI.

### Diccionario de sinónimos (buscador inteligente)

```json
{
  "cuadernos": "papel",
  "libros": "papel",
  "botellas": "plastico",
  "latas": "metal",
  "aceite usado": "aceite",
  "aparatos electronicos": "electronicos",
  "ropa": "textiles"
}
```

Se usa para traducir lo que el usuario escribe (ej. "tengo cuadernos") al material real antes de filtrar en la base de datos — sin necesidad de IA/NLP.

## 6. Plan por fases (hackathon, ~2 días)

| Fase | Contenido | Tiempo estimado |
|---|---|---|
| 1. Setup | Estructura del proyecto (frontend + backend), modelo de datos, dataset inicial de centros | 2-3h |
| 2. Auth básica | Registro/login de usuario (correo + contraseña hasheada) | 2-3h |
| 3. Buscador | Filtro por tipo de residuo (+ diccionario de sinónimos) y filtros de distancia/recojo/horario | 3-4h |
| 4. Mapa interactivo | Integrar Leaflet + OpenStreetMap, mostrar pines de centros, centrar según ubicación del usuario | 3-4h |
| 5. Geolocalización y orden | Ordenar por cercanía + priorización por plan (destacado/aliado/recomendado) | 2h |
| 6. Ficha de detalle | Vista de detalle de cada centro: fotos, servicios, WhatsApp, botón "Cómo llegar" | 2-3h |
| 7. Registro de centros | Formulario público de alta de centro (estado "pendiente") + acción simple de verificación | 2-3h |
| 8. Pulido + demo | Diseño visual, datos de ejemplo realistas, guion de demo | 2-3h |

## 7. Riesgos y mitigaciones

- **Dataset real de centros de reciclaje es limitado**: usar datos simulados pero realistas (zonas reales del distrito) y aclararlo en la presentación como "dataset semilla".
- **Pasarela de pago no es viable en el plazo**: mostrar el modelo de negocio (planes de visibilidad) como maqueta/mockup, sin cobro real funcionando.
- **Verificar que un "reciclador formal" realmente lo sea**: fuera de alcance del MVP; se puede mencionar como validación manual/curada por el equipo o como trabajo futuro (alianza con municipalidad).
- **Diferenciar visualmente planes pagos sin ser engañoso**: usar las etiquetas transparentes (⭐🤝📌) tal como se definió, dejando claro que es contenido patrocinado.
- **Auth completa (recuperar contraseña, verificar correo/celular) consume mucho tiempo**: implementar solo registro + login básico para el MVP; el resto queda como trabajo futuro.
- **Mapa interactivo con librerías de pago (Google Maps requiere billing)**: usar Leaflet + OpenStreetMap, que es gratis y no requiere API key, para no depender de configurar facturación durante la hackathon.
- **Diccionario de sinónimos incompleto**: cubrir explícitamente los términos que se usarán en la demo (cuadernos, botellas, latas, aceite usado, etc.) y aclarar que es un listado inicial ampliable.
- **Revisión/verificación de centros nuevos sin panel de administración**: para el MVP alcanza con una acción simple (endpoint protegido o edición directa en la base de datos) que cambie el estado a "verificado" — no hace falta un panel completo.
- **Subida de fotos**: evitar construir un sistema de upload propio; usar URLs de imágenes ya alojadas (stock o un servicio gratuito) para no perder tiempo en almacenamiento de archivos.

## 8. Lo que necesito confirmar contigo

- Stack preferido para la web (¿Next.js/React, o algo más simple tipo HTML/CSS/JS + backend ligero?).
- ¿Tienes datos reales de centros de reciclaje/recicladores, o simulamos un dataset semilla?
- ¿Quieres que el buscador incluya geolocalización real del navegador, o basta con un filtro por distrito/zona (sin pedir permisos de ubicación)?
- ¿La cuenta de usuario es indispensable para la demo, o priorizamos que cualquiera pueda buscar sin registrarse y dejamos el registro solo para dar de alta centros?
- Para la verificación de centros nuevos: ¿te alcanza con un cambio de estado simple (sin interfaz), o quieres una vista mínima tipo "lista de pendientes por aprobar"?
- ¿Prefieres Leaflet + OpenStreetMap (gratis, recomendado para el plazo) o ya tienes una cuenta de Google Maps Platform con billing configurado?
