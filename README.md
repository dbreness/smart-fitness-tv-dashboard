# Smart Fitness Dashboard

Aplicación web Next.js para seguir una rutina de pérdida de grasa y mantenimiento muscular desde una Smart TV o monitor grande.

## Arquitectura

```text
app/
  globals.css              Estilos base, dark mode y grid visual para TV
  layout.tsx               Metadata y configuración HTML
  page.tsx                 Entrada de la app
components/
  SmartFitnessDashboard.tsx Dashboard semanal + modo entrenamiento fullscreen
data/
  workouts.ts              Rutina semanal tipada, ejercicios y contenido técnico
tailwind.config.ts         Escala tipográfica responsive para TV
```

## Componente Principal

El componente `SmartFitnessDashboard` contiene:

- Dashboard semanal con día, tipo, duración, objetivo, equipo e intensidad.
- Vista detallada del día seleccionado.
- Modo entrenamiento fullscreen con un ejercicio a la vez.
- Temporizador de trabajo/descanso, progreso visual, sonido opcional y siguiente ejercicio.
- Navegación con flechas, Enter, Espacio, R y Escape.
- Consejos de postura, músculos trabajados y errores comunes por ejercicio.

## Configuración TV En Tailwind

La escala crítica vive en `tailwind.config.ts`:

```ts
fontSize: {
  tvLabel: ["clamp(1rem, 1.2vw, 1.45rem)", { lineHeight: "1.15" }],
  tvBody: ["clamp(1.1rem, 1.55vw, 1.85rem)", { lineHeight: "1.35" }],
  tvTitle: ["clamp(2rem, 4.2vw, 5.5rem)", { lineHeight: "0.95" }],
  tvHero: ["clamp(4rem, 9.4vw, 12.5rem)", { lineHeight: "0.86" }],
  tvTimer: ["clamp(6rem, 15vw, 18rem)", { lineHeight: "0.78" }]
}
```

## Uso

```bash
npm install
npm run dev
```

Luego abrir `http://localhost:3000`.

## Publicación

El sitio está preparado para GitHub Pages con export estático de Next.js. Cada push a `codex/initial-fitness-dashboard` ejecuta `.github/workflows/deploy-pages.yml` y publica `out/` en:

```text
https://dbreness.github.io/smart-fitness-tv-dashboard/
```
