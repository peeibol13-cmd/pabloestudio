# Seguridad de la web: qué se ha añadido y qué puedes hacer tú

La web está publicada en GitHub Pages, así que **el código es público**: cualquiera puede leerlo.
Eso no es un problema por sí mismo (no hay contraseñas ni claves dentro), pero sí hay que evitar
que alguien use tu formulario para molestar a tus clientas o para llenarte la agenda.

Esto es lo que ya está protegido y lo que depende de ti.

---

## 1. Lo que ya hace la web (nada que configurar)

| Protección | Qué evita |
|---|---|
| **No se puede incrustar en otra web** | Nadie puede meter tu web dentro de la suya (un iframe) para que tus clientas escriban sus datos creyendo que están en tu página. Si lo intentan, el navegador se queda en blanco. |
| **Campo trampa (honeypot)** | Un campo invisible que solo rellenan los robots. Si llega relleno, la reserva no se envía. |
| **Solo desde tu web** | El formulario comprueba que la petición sale de tu dirección. |
| **Límite por móvil: 3 reservas cada 24 h** | Si alguien intenta llenar tu agenda con números inventados desde el mismo móvil, se corta solo. A la clienta normal no le afecta nunca. |
| **Sin cookies de terceros, sin analítica, sin publicidad** | No hay Google Analytics, ni píxeles de Facebook, ni nada que lea a tus clientas. |
| **Datos justos** | Solo nombre, teléfono, correo (opcional) y nota. El recordatorio se guarda **en el móvil de la clienta**, no en tu web. |
| **Sin secretos en el código** | La dirección del Apps Script no es una contraseña: es solo el buzón. Lo que protege de verdad son los permisos del script (punto 3). |
| **Service worker acotado** | Solo guarda archivos de tu propia web. Las reservas, el mapa y WhatsApp nunca pasan por él. |

---

## 2. Lo que conviene saber (límites reales)

- **El límite de 3 reservas se guarda en el móvil del visitante.** Alguien con conocimientos puede borrarlo. Por eso el punto 3 (límite en el servidor) es el que de verdad protege.
- **El código es visible.** Si algún día pones una clave, un token o una contraseña en `index.html`, cualquiera la verá. Las claves van **siempre** en el Apps Script (Archivo → Propiedades del script), nunca en la web.
- **El formulario no tiene login.** No hace falta: no hay área privada. Si algún día la hay, se hace con Apps Script o con Firebase, no dentro del HTML.

---

## 3. Lo que tienes que hacer tú en Google (10 minutos, lo más importante)

Todo esto se hace en el Apps Script, no en GitHub.

### 3.1. Que la hoja no sea pública

1. Abre tu hoja de Google Sheets.
2. Arriba a la derecha: **Compartir**.
3. Comprueba que pone **"Solo las personas que añadas"** (no "Cualquier persona con el enlace").
4. Si está en "Cualquier persona con el enlace", cámbialo a restringido.

> La hoja tiene teléfonos de tus clientas: es un dato personal. Solo tú debes poder verla.

### 3.2. Que el script solo acepte lo que tú quieras

En el Apps Script:

1. **Implementar → Administrar implementaciones →** lápiz (editar).
2. **Ejecutar como: Yo** (así el script usa tu cuenta, no la del visitante).
3. **Quién tiene acceso: Cualquier usuario**. Esto es necesario para que la web pueda enviar
   reservas, pero significa que **cualquiera puede llamar a tu script**. Por eso el propio script
   debe protegerse: eso es lo que añadiremos en `Codigo.gs` (límite por móvil, antispam y
   validación de datos en el servidor).
4. Pulsa **Implementar**.

### 3.3. Aviso si algo raro pasa

En el Apps Script: **Activadores** (icono del reloj) → **Añadir activador** → función
`revisarLimites`, evento "Basado en tiempo", "Por horas". Te avisará si alguien está
intentando abusar del formulario.

> Esta función la añadiremos junto con el `Codigo.gs` nuevo.

---

## 4. Recomendaciones de sentido común

1. **No compartas capturas del Apps Script** (la URL `/exec` y el ID de la hoja).
   Con la URL se puede *llamar* al script, no *leer* la hoja, pero mejor no dar pistas.
2. **Copia de seguridad de la hoja**: Archivo → Hacer una copia, una vez al mes.
3. **Revisa las citas de vez en cuando**: si ves varias reservas con nombres raros o
   números repetidos, pon el Estado en `Cancelada` y avísame.
4. **El correo de confirmación**: cuando lo activemos, la clienta solo recibirá lo que tú le
   mandes. No metas en ese correo nada más que su cita.
5. **Contraseña de tu cuenta de Google**: activa la verificación en dos pasos. Si alguien entra
   en tu Gmail, entra también en tus citas.

---

## 5. Resumen

- La web ya no se deja incrustar, tiene antispam, límite por móvil y no usa cookies de terceros.
- Lo que falta es **la protección en el servidor** (Apps Script): límite real por teléfono,
  validación de datos y registro de lo que llega. Eso va dentro de `Codigo.gs`, y es lo
  siguiente que hay que hacer.
- **Ningún dato sensible puede vivir en el HTML**, porque el HTML lo ve todo el mundo.
