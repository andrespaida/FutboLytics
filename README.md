# 🏆 FutboLytics — Dashboard Premium Copa del Mundo

> Panel de análisis futbolístico del Mundial con diseño moderno tipo ESPN / Sofascore.  
> Construido con **HTML + CSS + JavaScript puros** — sin frameworks, sin dependencias, sin servidor.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Sin dependencias](https://img.shields.io/badge/dependencias-ninguna-brightgreen?style=flat-square)
![Responsive](https://img.shields.io/badge/responsive-sí-blue?style=flat-square)

---

## 📸 Vista General

```
┌─────────────────────────────────────────────────────────┐
│  🏆 FutboLytics          Favoritos · Estrellas · Pred.  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│   COPA DEL                                              │
│   MUNDO           32 sel · 64 partidos · 5 favoritos    │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  SECCIÓN 01 — Favoritos para ganar la Copa              │
│  ┌──────────────────────┐ ┌──────────┐ ┌──────────┐    │
│  │ 🇦🇷 Argentina  #1   │ │🇫🇷 FRA  │ │🇧🇷 BRA  │    │
│  │ ████████████ 28%    │ │ ████ 24% │ │ ███ 21% │    │
│  └──────────────────────┘ └──────────┘ └──────────┘    │
├─────────────────────────────────────────────────────────┤
│  SECCIÓN 02 — Estrellas del Mundial                     │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐         │
│  │ 🐐   │ │  ⚡  │ │  🎯  │ │  🌟  │ │  💪  │         │
│  │Messi │ │Mbappé│ │Bell. │ │Viní. │ │Haal. │         │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘         │
├─────────────────────────────────────────────────────────┤
│  SECCIÓN 03 — Probabilidades de Victoria                │
│  ARG ████████████████ 28%    Tabla + Anillos SVG        │
│  FRA ██████████████   24%                               │
│  BRA ████████████     21%                               │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Inicio Rápido

No requiere instalación, servidor local ni terminal.

```bash
# 1. Clona o descarga el proyecto
git clone https://github.com/tu-usuario/wc-analytics.git

# 2. Entra a la carpeta
cd wc-analytics

# 3. Abre el archivo principal en tu navegador
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

O simplemente haz **doble clic** en `index.html`. Listo.

---

## 📁 Estructura del Proyecto

```
wc-analytics/
│
├── index.html       ← Estructura HTML semántica completa
├── style.css        ← Todos los estilos, animaciones y responsive
├── script.js        ← Lógica de animaciones e interactividad
└── README.md        ← Este archivo
```

> El proyecto vive en **3 archivos**. No hay carpetas adicionales, no hay `node_modules`, no hay `package.json`.

---

## ✨ Características

### Diseño
- Estética **dark premium** inspirada en ESPN, FIFA y Sofascore
- Paleta: negro profundo + azul marino + **dorado** + detalles neón
- Tipografía: `Bebas Neue` (títulos) + `Barlow Condensed` (UI)
- Efectos **glassmorphism** y grid de fondo animado
- Totalmente **responsive** — desktop, tablet y móvil

### Secciones

#### 🥇 Favoritos para ganar la Copa
- 5 tarjetas con bandera, confederación y métricas de favoritismo
- Tarjeta destacada (#1 Argentina) con doble ancho y glow pulsante
- Barras de progreso animadas con gradiente dorado
- Tags de estado: Campeón Vigente, Potencia Europea, En Ascenso…

#### ⭐ Estrellas del Mundial
- 6 player cards (Messi, Mbappé, Bellingham, Vinícius, Haaland + extensible)
- Aura de color única por jugador
- Estadísticas: goles, asistencias, rating global
- Barra de impacto animada y badge personalizado por jugador

#### 📊 Probabilidades de Victoria
- **Gráfico de barras horizontales** con gradientes por selección
- **Tabla detallada** con tendencias (▲/▼) y cuotas
- **5 anillos SVG tipo donut** animados independientemente
- Nota de modelo estadístico con actualización en tiempo real (visual)

---

## 🎬 Animaciones e Interactividad

Todas implementadas en JavaScript vanilla, sin librerías:

| Efecto | Descripción |
|--------|-------------|
| Contadores hero | Números animados con easing cúbico al cargar |
| Barras de progreso | Animación de entrada con `data-width` y `setTimeout` escalonado |
| Anillos SVG | `stroke-dashoffset` animado con `IntersectionObserver` |
| Scroll reveal | Fade-up al entrar en viewport con `IntersectionObserver` |
| Tilt 3D | Perspectiva CSS dinámica con `mousemove` en tarjetas de favoritos |
| Sparkle hover | Gradiente radial que sigue el cursor en player cards |
| Glow pulsante | `requestAnimationFrame` con seno en tarjeta destacada |
| Navbar activa | Enlace activo cambia al hacer scroll por sección |
| Live badge | Texto parpadeante con efecto de actualización cada 8s |

---

## 🛠️ Cómo Agregar una Nueva Tarjeta de Jugador

1. Abre `index.html`
2. Localiza el cierre de `.players-grid` (busca `</div><!-- fin .players-grid -->`)
3. Pega este bloque **antes** de ese cierre:

```html
<div class="player-card">
  <div class="player-number">NÚMERO</div>
  <div class="player-aura aura-COLOR"></div>
  <div class="player-top">
    <div class="player-avatar">EMOJI</div>
  </div>
  <div class="player-body">
    <h3 class="player-name">Nombre Apellido</h3>
    <div class="player-meta">
      <span class="player-flag">🏳️</span>
      <span class="player-country">País</span>
      <span class="player-pos pos-fw">POS</span>
    </div>
    <div class="player-stats">
      <div class="pstat"><span class="pstat-val">0</span><span class="pstat-lbl">Goles</span></div>
      <div class="pstat"><span class="pstat-val">0</span><span class="pstat-lbl">Asist.</span></div>
      <div class="pstat"><span class="pstat-val">0</span><span class="pstat-lbl">Rating</span></div>
    </div>
    <div class="player-bar-wrap">
      <div class="player-bar-label">Impacto Global</div>
      <div class="player-bar-track">
        <div class="player-bar-fill" data-width="85" style="width:0%"></div>
      </div>
    </div>
  </div>
  <div class="player-badge badge-COLOR">TEXTO</div>
</div>
```

4. Actualiza el CSS del grid en `style.css` si agregas más de 5 jugadores:

```css
/* Cambiar a grid adaptable para cualquier número de tarjetas */
.players-grid {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
```

**`script.js` no requiere ningún cambio** — detecta automáticamente las nuevas tarjetas.

---

## 🎨 Clases de Color Disponibles

### Auras de jugador
| Clase | Color |
|-------|-------|
| *(sin clase)* | Dorado (default) |
| `aura-blue` | Azul neón |
| `aura-red` | Rojo neón |
| `aura-yellow` | Amarillo |
| `aura-teal` | Teal / verde agua |

### Badges de jugador
| Clase | Color |
|-------|-------|
| *(sin clase)* | Dorado |
| `badge-blue` | Azul |
| `badge-red` | Rojo |
| `badge-yellow` | Amarillo |
| `badge-teal` | Teal |

---

## 📐 Breakpoints Responsive

| Breakpoint | Columnas favoritos | Columnas jugadores |
|------------|--------------------|--------------------|
| ≥ 1200px | 3 columnas | 5 columnas |
| 900–1199px | 2 columnas | 3 columnas |
| 600–899px | 2 columnas | 2 columnas |
| < 600px | 1 columna | 2 columnas |

---

## 🧰 Tecnologías Utilizadas

| Tecnología | Uso |
|------------|-----|
| HTML5 semántico | Estructura (`<header>`, `<main>`, `<section>`, `<footer>`) |
| CSS Grid | Layout de secciones, favoritos y probabilidades |
| CSS Flexbox | Navbar, tarjetas, metadatos de jugadores |
| CSS Custom Properties | Sistema de tokens de diseño (colores, radios, sombras) |
| CSS Animations | `@keyframes`, `transition`, `transform` |
| SVG inline | Anillos donut con `stroke-dashoffset` |
| Vanilla JS ES6+ | `IntersectionObserver`, `requestAnimationFrame`, `querySelectorAll` |
| Google Fonts | `Bebas Neue`, `Barlow`, `Barlow Condensed` |

---

## 🌐 Compatibilidad

| Navegador | Soporte |
|-----------|---------|
| Chrome 90+ | ✅ Completo |
| Firefox 88+ | ✅ Completo |
| Safari 14+ | ✅ Completo |
| Edge 90+ | ✅ Completo |
| IE 11 | ❌ No soportado |

> Requiere soporte para `CSS Grid`, `CSS Custom Properties` e `IntersectionObserver`.

---

## 📄 Licencia

MIT — libre para uso personal y comercial.

---

<div align="center">
  Construido con ⚽ y sin una sola dependencia externa
</div>