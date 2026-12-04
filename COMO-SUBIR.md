# Subir los archivos nuevos a GitHub

## Antes de empezar: qué hay ya en tu repositorio

He mirado tu repositorio. Ahora mismo tiene **copias sueltas en la raíz** que no hacen falta:

```
1.jpg   2.jpg   3.jpg   pablo.jpg            ← repetidas de fotos/
apple-touch-icon.png  icon-192.png  icon-512.png  icon-maskable-512.png   ← repetidas de icons/
```

Y los nombres de dentro de `icons/` **son distintos** a los de la raíz: `icons/icon-512.png` del
repo (32 KB) no es el que usa la web nueva (28 KB). Si solo subes unos y no otros, la web puede
seguir enseñando los iconos viejos.

**Lo que tiene que quedar al final**, sin nada suelto en la raíz:

```
index.html
sw.js
manifest.webmanifest
og.jpg
robots.txt
sitemap.xml
LEEME.md
SEGURIDAD.md
PASO-5-URL-APPS-SCRIPT.md
fotos/    1.jpg  2.jpg  3.jpg  pablo.jpg
icons/    apple-touch-icon.png  icon-192.png  icon-512.png  icon-maskable-512.png
apps-script/  Codigo.gs
```

Los archivos sueltos de la raíz se pueden borrar después de subir todo (paso 5), no antes.

---

## 1. Descarga y descomprime

Descarga `pabloestudio-web.zip` de la tarjeta de archivos y descomprímelo en el escritorio.
Te quedará una carpeta `pabloestudio-web` con 11 archivos y 3 carpetas.

---

## 2. Entra en el repositorio

1. Abre `https://github.com/peeibol13-cmd/pabloestudio` e inicia sesión.
2. Comprueba arriba a la izquierda que la rama que dice es **`main`**.

---

## 3. Sube los archivos de la raíz

1. Pulsa **Add file → Upload files**.
2. **Arrastra desde la carpeta descomprimida** estos 9 archivos (no las carpetas todavía):
   `index.html`, `sw.js`, `manifest.webmanifest`, `og.jpg`, `robots.txt`, `sitemap.xml`,
   `LEEME.md`, `SEGURIDAD.md`, `PASO-5-URL-APPS-SCRIPT.md`.
3. Abajo escribe el mensaje: `web nueva con seguridad` y pulsa **Commit changes**.
4. Los archivos que ya existían se **reemplazan** sin preguntar. Es lo que queremos.

---

## 4. Sube las carpetas (una por una)

GitHub **no deja arrastrar carpetas** desde el explorador de Windows en algunos navegadores, así que
si al arrastrar `fotos` no pasa nada, hazlo así:

**Opción A (arrastrar la carpeta):** pulsa **Add file → Upload files**, arrastra la carpeta
`fotos` entera y pulsa **Commit changes**. Repite con `icons` y con `apps-script`.

**Opción B (si no deja arrastrar):** entra en la carpeta en GitHub y usa **Add file → Upload files**
dentro de ella.

| Carpeta | Qué subir | Dónde termina |
|---|---|---|
| `fotos` | `1.jpg`, `2.jpg`, `3.jpg`, `pablo.jpg` | `fotos/1.jpg` … |
| `icons` | `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | `icons/…` |
| `apps-script` | `Codigo.gs` | `apps-script/Codigo.gs` |

> `apps-script/Codigo.gs` en el repositorio es solo una copia para que no lo pierdas.
> La web **no** lo usa. El que funciona es el que está pegado en Google Apps Script.

---

## 5. Borra los archivos sueltos de la raíz (opcional pero recomendado)

Ya tienes `fotos/` e `icons/` con todo dentro, así que los sueltos sobran:

`1.jpg`, `2.jpg`, `3.jpg`, `pablo.jpg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`,
`icon-maskable-512.png`.

Para borrarlos: pulsa en el archivo → icono de la **papelera** → **Commit changes**.
Hazlo **después** de haber subido las carpetas, nunca antes.

Si te da miedo romper algo, déjalos: no molestan, solo ocupan sitio.

---

## 6. Espera y comprueba

1. GitHub Pages tarda **1-2 minutos** en publicar.
2. Abre `https://peeibol13-cmd.github.io/pabloestudio/` en **ventana privada**.
3. Debe verse la web nueva (portada oscura, "Reserva tu cita" con tarjetas de servicio).
4. Abre el menú del navegador → **Herramientas de desarrollo → Application → Service Workers**:
   debe decir `pbe-v8`.

---

## 7. Si el móvil sigue enseñando la versión vieja

Es la caché del móvil, no GitHub:

- **Android/Chrome:** menú ⋮ → Ajustes → Privacidad → Borrar datos de navegación → *Imágenes y archivos en caché*.
- **iPhone/Safari:** Ajustes → Safari → Borrar historial y datos.
- O ábrela en **ventana privada** para comprobarlo al momento.

---

## Resumen rápido

| Paso | Acción | Tiempo |
|---|---|---|
| 1 | Descomprimir el ZIP | 1 min |
| 2 | Abrir el repo en `main` | 30 s |
| 3 | Upload files → 9 archivos de la raíz | 2 min |
| 4 | Upload files → carpetas `fotos`, `icons`, `apps-script` | 3 min |
| 5 | (Opcional) borrar los 8 archivos sueltos de la raíz | 2 min |
| 6 | Esperar 2 min y comprobar en ventana privada | 3 min |
