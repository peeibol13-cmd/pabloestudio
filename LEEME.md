# PabloEstudio · web y reservas

Web de la peluquería PabloEstudio (Córdoba), con reserva de cita online.
Publicada en GitHub Pages: https://peeibol13-cmd.github.io/pabloestudio/

## Qué hay en esta carpeta

| Archivo / carpeta | Para qué |
|---|---|
| `index.html` | La web completa: precios, galería, reserva en 3 pasos, privacidad. |
| `sw.js` | Hace que la web abra rápido y sin conexión. **Cambia `VERSION` en cada subida.** |
| `manifest.webmanifest` | Para poder instalarla como app en el móvil. |
| `og.jpg` | Imagen que sale al compartir el enlace en WhatsApp o Instagram. |
| `robots.txt` y `sitemap.xml` | Para que Google la encuentre. |
| `fotos/` | Fotos del estudio y de los trabajos. |
| `icons/` | Iconos de la app instalable. |
| `COMO-SUBIR.md` | Cómo subir estos archivos a GitHub, paso a paso. |
| `SEGURIDAD.md` | Qué protege la web y qué tienes que revisar en Google. |
| `PASO-5-URL-APPS-SCRIPT.md` | Cómo pegar la URL del Apps Script y volver a publicar, paso a paso. |
| `apps-script/Codigo.gs` | El script de Google que guarda las citas y avisa. Se pega en Apps Script, **no se sube a GitHub**. |

## Cómo subir los cambios a GitHub

1. Entra en https://github.com/peeibol13-cmd/pabloestudio
2. Pulsa **Add file → Upload files**.
3. Arrastra **el contenido** de esta carpeta (no la carpeta entera): `index.html`, `sw.js`,
   `manifest.webmanifest`, `og.jpg`, `robots.txt`, `sitemap.xml` y las carpetas `fotos` e `icons`.
4. Abajo escribe un mensaje, por ejemplo `web nueva`, y pulsa **Commit changes**.
5. Espera 1-2 minutos y abre la web. Si ves la versión antigua, en `sw.js` sube el número de
   `VERSION` (por ejemplo `pbe-v7` → `pbe-v8`) y vuelve a subirlo.

## Lo que hay que cambiar si tocas datos del negocio

Todo está en `index.html`, en el bloque `DATOS DEL NEGOCIO`:

- `WHATSAPP`: el móvil con el 34 delante, sin espacios.
- `EMAIL`, `DIRECCION`, `INSTAGRAM`.
- `S`: servicios, precio y duración en minutos.
- `H`: horario. `0` = domingo. Un día que no aparece está cerrado.
- `PASO`: cada cuántos minutos empieza una cita.
- `DIAS_VISTA`: cuántos días hacia delante se puede reservar.
- `API`: la dirección del Apps Script (acaba en `/exec`). Si se deja vacía, la reserva se manda por WhatsApp.

## Reservas automáticas (Google Sheets + Apps Script)

1. Crea una hoja de cálculo nueva en Google Sheets.
2. **Extensiones → Apps Script**, borra lo que haya y pega `apps-script/Codigo.gs`.
3. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: **Yo**.
   Quién tiene acceso: **Cualquier usuario**. Autoriza los permisos.
4. Copia la URL (acaba en `/exec`) y pégala en `API` dentro de `index.html`.
   Los pasos con detalle, uno a uno, están en **`PASO-5-URL-APPS-SCRIPT.md`**.
5. En la hoja, cada reserva es una fila. Para cancelar, cambia el Estado a `Cancelada`.
   Para bloquear una hora, añade una fila con Estado `Bloqueada`.

## Privacidad

La web guarda en el móvil del cliente solo su nombre y teléfono (y el correo si lo escribe)
para no tener que repetirlos la próxima vez. Se borran con "Borrar mis datos" en la reserva.
La política de privacidad está al final de la página.
