# 🍴 Recetario · Comé Simple

App personal de recetas con menú semanal, meal prep y lista de compras.

---

## 🚀 Subir a Vercel (gratis, 5 minutos)

### Opción A — Sin instalar nada (recomendada)

1. Creá una cuenta gratis en **github.com**
2. Creá un repositorio nuevo (ej: `mi-recetario`)
3. Subí todos estos archivos al repositorio
4. Andá a **vercel.com** → "Add New Project"
5. Conectá tu cuenta de GitHub y elegí el repositorio
6. Vercel detecta automáticamente que es Vite → clic en **Deploy**
7. En 2 minutos tenés una URL pública (ej: `mi-recetario.vercel.app`)

### Opción B — Desde la terminal

```bash
# 1. Instalar dependencias
npm install

# 2. Probar en local
npm run dev
# Abre http://localhost:5173

# 3. Instalar Vercel CLI y subir
npm install -g vercel
vercel
```

---

## 📱 Instalar en el celular como app

Una vez que tenés la URL de Vercel:

**Android (Chrome):**
1. Abrí la URL en Chrome
2. Tocá los 3 puntitos → "Agregar a pantalla de inicio"
3. Confirmás y listo — aparece como app con ícono

**iPhone (Safari):**
1. Abrí la URL en Safari
2. Tocá el botón compartir (cajita con flecha)
3. "Añadir a pantalla de inicio"
4. Confirmás y listo

---

## 💻 Correr en tu computadora

```bash
npm install
npm run dev
```

Abre automáticamente en `http://localhost:5173`

---

## 📁 Estructura del proyecto

```
recetario/
├── public/
│   ├── icon.svg          # Ícono de la app
│   └── manifest.json     # Config PWA (para instalar en celu)
├── src/
│   ├── App.jsx           # Toda la app
│   └── main.jsx          # Entry point
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

---

Creado con ❤️ usando las recetas de **Comé Simple** by @daleatucuerpomorfi
