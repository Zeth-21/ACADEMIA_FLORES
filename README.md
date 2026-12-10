# Landing Page · Academia Preuniversitaria Flores (Ciclo Verano 2027)

Landing page mobile-first para captar inscripciones de **Academia Preuniversitaria Flores** (Ayacucho, Perú · `CON.R.D.R: 0373-2025` · «Donde tu talento florece»), construida con **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **React Hook Form + Zod** e integración directa con **Google Sheets (Google Apps Script)**.

---

## 1. Cómo ejecutar el proyecto en tu computadora

```bash
# 1. Instalar dependencias (si aún no lo hiciste)
npm install

# 2. Crear tu archivo de variables de entorno a partir del ejemplo
copy .env.example .env.local

# 3. Levantar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 2. Cómo conectar el formulario con Google Sheets (Excel en la nube)

Esta integración es **100% gratuita**, no requiere servidor, guarda cada inscripción al instante en tiempo real, y puedes **exportarla a Excel (`.xlsx`)** en cualquier momento desde *Archivo → Descargar → Microsoft Excel*.

### Paso 1: Crear la hoja de cálculo
1. Entra a [Google Sheets](https://sheets.google.com) con la cuenta de Google de la academia.
2. Crea una hoja nueva y ponle de título: **`Inscripciones Academia Flores - Verano 2027`**.

### Paso 2: Pegar el script `Code.gs`
1. En el menú superior de tu hoja, ve a **Extensiones → Apps Script**.
2. Borra el código que aparece por defecto (`function myFunction() {}`).
3. Abre el archivo [`apps-script/Code.gs`](./apps-script/Code.gs) de este proyecto, copia **todo su contenido** y pégalo en el editor de Apps Script.
4. *(Opcional)* Si deseas recibir un correo cada vez que alguien se inscriba, cambia `ENVIAR_CORREO_ACADEMIA: true` y coloca el correo de la academia en `CORREO_ACADEMIA`.
5. Haz clic en el ícono de **Guardar** (💾).

### Paso 3: Publicar como Aplicación Web
1. Haz clic en el botón azul **Implementar → Nueva implementación** (arriba a la derecha).
2. En **Seleccionar tipo** (ícono de engranaje), elige **Aplicación web**.
3. Configura exactamente así:
   - **Descripción:** `API Inscripciones Verano 2027`
   - **Ejecutar como:** `Yo (tu correo)`
   - **Quién tiene acceso:** `Cualquier persona` *(necesario para que el formulario público envíe los datos; nadie podrá ver tu hoja de cálculo)*.
4. Haz clic en **Implementar**.
5. Si Google solicita permisos, haz clic en **Autorizar acceso → Avanzado → Ir a ... (no seguro) → Permitir**.
6. Copia la **URL de la aplicación web** (termina en `/exec`).

### Paso 4: Conectar la URL en la landing page
1. Abre `.env.local` y pega tu URL:
   ```env
   NEXT_PUBLIC_APPS_SCRIPT_URL=https://script.google.com/macros/s/TU_ID_AQUI/exec
   ```
2. Reinicia `npm run dev` (o agrega esa misma variable en tu plataforma de despliegue cuando publiques el sitio).
3. Haz una inscripción de prueba: verás que el script crea automáticamente las 4 pestañas (**`Preuniversitario`**, **`Escolar`**, **`COAR`** y **`Todas`**) con encabezados guinda/dorado, fila congelada, código `FLO-2027-0001` y menú desplegable de estado (`Pendiente` / `Contactado` / `Matriculado`).

> **Nota sobre escalabilidad:** Toda la lógica de envío está aislada en [`src/lib/submitInscripcion.ts`](./src/lib/submitInscripcion.ts). Si más adelante deseas migrar a **Supabase (PostgreSQL)**, **Airtable** o **Excel Online (Power Automate)**, solo cambias ese archivo sin tocar la interfaz.

---

## 3. Dónde editar textos, precios, fechas, sedes y fotos

- **Todos los textos, precios, fechas, teléfonos, redes y sedes:** [`src/config/siteConfig.ts`](./src/config/siteConfig.ts)
- **Marcadores por completar:** Busca `[COMPLETAR:` en `src/config/siteConfig.ts` para rellenar tu cifra real de ingresantes, años de trayectoria, correo y enlaces de Facebook/TikTok/Instagram.
- **Testimonios reales:** En `src/config/siteConfig.ts`, el arreglo `testimonials` está vacío (`[]`) para no inventar testimonios. Cuando agregues testimonios reales, la sección aparecerá automáticamente.
- **Fotos e imágenes:** Revisa [`public/img/GUIA_FOTOS.md`](./public/img/GUIA_FOTOS.md).

---

## 4. Estructura del proyecto

```text
├── apps-script/
│   └── Code.gs                     # Script listo para pegar en Google Sheets
├── public/
│   ├── img/                        # Logo oficial, afiches, fotos de sedes y GUIA_FOTOS.md
│   └── manifest.json               # Configuración PWA ligera
├── src/
│   ├── app/
│   │   ├── globals.css             # Paleta Flores, papel rasgado, sombras y dark mode
│   │   ├── layout.tsx              # Fuentes Oswald/Nunito Sans, SEO local, JSON-LD, GA4/Pixel
│   │   ├── page.tsx                # Página principal
│   │   ├── privacidad/page.tsx     # Política de Privacidad (Ley N.° 29733)
│   │   ├── robots.ts               # robots.txt automático
│   │   └── sitemap.ts              # sitemap.xml automático
│   ├── components/                 # 12 secciones + Formulario Wizard + Mini-test + Extras
│   ├── config/siteConfig.ts        # Archivo único editable de configuración
│   └── lib/
│       ├── analytics.ts            # Captura UTM + eventos GA4 y Meta Pixel
│       └── submitInscripcion.ts    # Adaptador desacoplado de envío al backend
└── .env.example                    # Plantilla de variables de entorno
```
