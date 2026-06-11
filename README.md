# GLIM Design System

> v1.3 — abril 2026

Sistema de diseño del portal GLIM. CSS puro, sin dependencias, basado en CSS Custom Properties.

---

## Estructura

```
glim-ds/
│
├── index.css                   ← Importación única de todo el sistema
│
├── tokens/
│   └── tokens.css              ← Variables CSS: colores, tipografía, spacing, radius
│
├── components/
│   ├── buttons/
│   │   ├── buttons.css         ← Primary, Secondary, Tertiary, Green, Danger, Icon, Split
│   │   └── index.html          ← Preview interactiva
│   ├── badges/
│   │   └── badges.css          ← Filled (6 variantes), Outline, Product pills, Invite code
│   ├── inputs/
│   │   └── inputs.css          ← Input, Floating label, Select, Checkbox, Toggle, Search
│   ├── cards/
│   │   └── cards.css           ← Card, Card-sm, Card-dark, Setting row, Summary box, Saldo bar
│   ├── table/
│   │   └── table.css           ← Table responsive (3 breakpoints, data-priority)
│   ├── navigation/
│   │   └── navigation.css      ← Sidebar expandido/colapsado, Tabs, Breadcrumb, Alert banners
│   ├── stepper/
│   │   └── stepper.css         ← 4 estados: pending, active, done, error
│   └── modal/
│       └── modal.css           ← Modal, Empty state, Tooltip
│
├── patterns/                   ← Composiciones de múltiples componentes
│   ├── benefit-list/
│   ├── purchase-flow/
│   └── profile/
│
└── pages/                      ← Pantallas completas del portal
```

---

## Uso rápido

### Todo el sistema

```html
<link rel="stylesheet" href="glim-ds/index.css">
```

### Solo lo que necesitás

```html
<!-- Siempre tokens primero -->
<link rel="stylesheet" href="glim-ds/tokens/tokens.css">
<!-- Luego los componentes -->
<link rel="stylesheet" href="glim-ds/components/buttons/buttons.css">
<link rel="stylesheet" href="glim-ds/components/badges/badges.css">
```

---

## Tokens principales

| Variable | Valor | Uso |
|---|---|---|
| `--neutral-900` | `#080C12` | Botones primarios, texto fuerte |
| `--green-500` | `#16A34A` | Botón verde, saldos, stepper done |
| `--color-negative` | `var(--neutral-900)` | Números negativos — **nunca rojo** |
| `--radius-btn` | `62px` | Exclusivo para botones |
| `--font` | `'Inter'` | Toda la UI, incluyendo números |
| `--font-heading` | `'Work Sans'` | Solo H1 y títulos de portada |

---

## Convenciones

### Botones
- `btn-primary` → CTA principal. **Uno solo** por vista.
- `btn-secondary` → Acción secundaria, siempre junto a un primario.
- `btn-tertiary` → Acciones terciarias, links de texto.
- `btn-danger` → Solo acciones destructivas. **Nunca para números negativos.**
- Estado disabled → usar clase `.disabled`, no atributo `disabled`.

### Números negativos
```html
<!-- ✅ Correcto -->
<span style="color: var(--color-negative)">-$45.000,00</span>

<!-- ❌ Nunca hacer -->
<span style="color: var(--red-500)">-$45.000,00</span>
```

### Tabla responsive
Agregar `data-priority` y `data-label` en cada `th` y `td`:
```html
<th data-priority="1">Siempre visible</th>
<th data-priority="2">Oculto en mobile card</th>
<th data-priority="3">Oculto en tablet</th>
<td data-priority="1" data-label="Nombre">...</td>
<td data-priority="1" class="td-actions">...</td>
```

---

## Tipografía

```html
<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@700;800&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

| Familia | Uso |
|---|---|
| Work Sans Bold/ExtraBold | Solo H1 y títulos de portada/pantalla |
| Inter (todos los pesos) | Todo lo demás — body, labels, UI, números |

---

## Figma

Archivo: [📐 GLIM — Design System](https://www.figma.com/design/QXTJXz6vOkj0PeJLCHegEw/)
Variables: Color Tokens + Spacing & Radius sincronizados con este CSS.

---

*GLIM Design System v1.3 — abril 2026*
