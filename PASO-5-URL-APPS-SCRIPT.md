# Pegar la URL del Apps Script en `index.html` y volver a publicar

Esto es la última parte del paso 5: coger la dirección que te da Google y ponerla en la web.
Solo hay que hacerlo si has creado una implementación nueva del Apps Script (una hoja nueva o un script nuevo).
Si solo has cambiado cosas de la web (textos, precios, fotos), **sáltate esto**.

---

## 1. Copiar la URL del Apps Script

1. Abre el Apps Script de tu hoja: en Google Sheets, **Extensiones → Apps Script**.
2. Arriba a la derecha, pulsa **Implementar** → **Administrar implementaciones**.
3. En la implementación de tipo **Aplicación web**, copia la **URL de la aplicación web**.
   Es larga y termina en **`/exec`**. Ejemplo:

   ```
   https://script.google.com/macros/s/AKfycbwFkh1IPEJUXdLsSPvY5uhpBelGK7cyUvfB_zJFIAdgGohIroOp3-1K9ukIhWIsuSKgzg/exec
   ```

4. Si no existe ninguna, créala: **Implementar → Nueva implementación → Tipo: Aplicación web**,
   **Ejecutar como: Yo**, **Quién tiene acceso: Cualquier usuario** → **Implementar** → autoriza los permisos.
   Esa URL es la que tienes que copiar.

---

## 2. Pegarla en `index.html` (en GitHub, sin descargar nada)

1. Entra en `https://github.com/peeibol13-cmd/pabloestudio`.
2. Pulsa en **`index.html`** en la lista de archivos.
3. Arriba a la derecha del archivo, pulsa el **icono del lápiz** (Edit this file).
4. Pulsa dentro del texto y usa **Ctrl + F** (en Mac, Cmd + F) para buscar:

   ```
   var API
   ```

5. Verás esta línea (todo en una sola línea):

   ```
   var API = "https://script.google.com/macros/s/AKfycbwFkh1IPEJUXdLsSPvY5uhpBelGK7cyUvfB_zJFIAdgGohIroOp3-1K9ukIhWIsuSKgzg/exec";
   ```

6. **Selecciona solo lo que hay entre las comillas** (la dirección, sin las comillas) y pega encima
   la URL que copiaste en el paso 1. Tiene que quedar así, con las comillas a los lados:

   ```
   var API = "AQUI_TU_URL_QUE_ACABA_EN_exec";
   ```

   Cuidado con tres cosas:
   - **No borres las comillas** `"`.
   - **No borres el punto y coma** `;` del final.
   - **No dejes espacios** dentro de las comillas.

7. Baja hasta el final de la página y pulsa el botón verde **Commit changes**.
   En el mensaje escribe, por ejemplo, `url apps script` y confirma con **Commit changes**.

---

## 3. Subir la versión del service worker (para que los móviles se enteren)

1. Vuelve a la página principal del repositorio.
2. Pulsa en **`sw.js`**.
3. Pulsa el **icono del lápiz**.
4. Busca con **Ctrl + F**:

   ```
   VERSION
   ```

5. Verás:

   ```
   var VERSION = "pbe-v7";
   ```

6. Cambia **solo el número**: `pbe-v7` → **`pbe-v8`**. Queda:

   ```
   var VERSION = "pbe-v8";
   ```

7. **Commit changes** con el mensaje `pbe-v8`.

> Cada vez que cambies algo de la web, sube este número: `v8`, `v9`, `v10`…
> Si no lo subes, el móvil puede seguir enseñando la versión vieja guardada.

---

## 4. Comprobar que ha funcionado

1. Espera **1-2 minutos** (GitHub Pages tarda un poco en publicar).
2. Abre la web en una **ventana privada** del móvil o del ordenador
   (así no te enseña la copia guardada).
3. Baja a **"Reserva tu cita"**, elige un servicio y un día:
   - Si aparecen las **horas libres** y las ocupadas salen tachadas, la URL está bien.
   - Si sale "Elige un servicio…" pero nunca aparecen horas, o la página se queda pensando,
     la URL está mal: vuelve al paso 2 y revísala (comillas, `/exec` al final, sin espacios).
4. Para probar de verdad, haz **una reserva de prueba** con tu propio nombre y teléfono.
   Luego bórrala en la hoja de Google poniendo el **Estado** en `Cancelada` y la hora volverá a quedar libre.

---

## Si algo falla

| Lo que ves | Qué pasa | Solución |
|---|---|---|
| La web sigue igual después de subir todo | El móvil guarda la copia vieja | Borra caché o abre en ventana privada. Sube `VERSION` a `v8`. |
| No salen horas nunca | La URL de `API` está mal | Repite el paso 2. Debe empezar por `https://script.google.com/macros/s/` y acabar en `/exec`. |
| "No se ha podido reservar" al enviar | La implementación no es "Cualquier usuario" o falta autorizar | Apps Script → Implementar → Administrar implementaciones → editar → **Quién tiene acceso: Cualquier usuario** → Nueva versión. |
| La reserva entra en la hoja pero no te llega el correo | Gmail manda los correos de "yo a mí mismo" a Promociones o Spam | Busca en Spam y marca "No es spam". |
| El enlace del correo no cancela la cita | El `Codigo.gs` actual no tiene la acción de cancelar | Hay que arreglar el script (te lo puedo preparar). |
