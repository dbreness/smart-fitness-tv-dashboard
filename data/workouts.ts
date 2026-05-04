export type Exercise = {
  name: string;
  block: string;
  equipment: string;
  sets: string;
  reps: string;
  rest: number;
  work: number;
  suggestedWeight: string;
  muscles: string[];
  cues: string[];
  commonMistakes: string[];
};

export type WorkoutDay = {
  id: string;
  day: string;
  type: string;
  duration: string;
  objective: string;
  intensity: string;
  equipment: string;
  note: string;
  exercises: Exercise[];
};

const warmup: Exercise[] = [
  {
    name: "Marcha rápida o cuerda suave",
    block: "Calentamiento",
    equipment: "Cuerda opcional",
    sets: "1",
    reps: "2 min",
    rest: 0,
    work: 120,
    suggestedWeight: "Peso corporal",
    muscles: ["Pantorrillas", "Core", "Hombros"],
    cues: ["Subí temperatura sin agotarte.", "Caé suave y mantené respiración nasal si podés."],
    commonMistakes: ["Arrancar demasiado fuerte.", "Saltar rígido con talones pesados."]
  },
  {
    name: "Movilidad de hombros",
    block: "Calentamiento",
    equipment: "Sin equipo",
    sets: "1",
    reps: "1 min",
    rest: 0,
    work: 60,
    suggestedWeight: "Sin carga",
    muscles: ["Deltoides", "Escápulas", "Pectoral"],
    cues: ["Círculos amplios y controlados.", "Separá hombros de orejas."],
    commonMistakes: ["Compensar con cuello.", "Mover rápido sin rango real."]
  },
  {
    name: "Sentadilla sin peso",
    block: "Calentamiento",
    equipment: "Peso corporal",
    sets: "1",
    reps: "15 reps",
    rest: 0,
    work: 50,
    suggestedWeight: "Sin carga",
    muscles: ["Cuádriceps", "Glúteos", "Core"],
    cues: ["Rodillas siguen la línea del pie.", "Pecho alto y abdomen activo."],
    commonMistakes: ["Colapsar rodillas hacia adentro.", "Perder talones del piso."]
  }
];

export const workoutDays: WorkoutDay[] = [
  {
    id: "lunes",
    day: "Lunes",
    type: "Fuerza A",
    duration: "40-50 min",
    objective: "Construir fuerza base y elevar gasto calórico",
    intensity: "7/10",
    equipment: "Mancuernas + KB + mat",
    note: "Técnica limpia. Descanso 60-90s.",
    exercises: [
      ...warmup,
      {
        name: "Sentadilla goblet",
        block: "Fuerza A",
        equipment: "Kettlebell 12 kg",
        sets: "4",
        reps: "10-12",
        rest: 75,
        work: 50,
        suggestedWeight: "KB 12 kg",
        muscles: ["Cuádriceps", "Glúteos", "Core"],
        cues: ["Kettlebell pegada al pecho.", "Bajá controlado y empujá el piso al subir."],
        commonMistakes: ["Redondear espalda.", "Dejar que las rodillas colapsen."]
      },
      {
        name: "Press pecho en piso",
        block: "Fuerza A",
        equipment: "Mancuernas",
        sets: "4",
        reps: "10-12",
        rest: 75,
        work: 45,
        suggestedWeight: "Mancuernas moderadas",
        muscles: ["Pectoral", "Tríceps", "Deltoide anterior"],
        cues: ["Codos a 45 grados.", "Pausa breve cuando el brazo toque el piso."],
        commonMistakes: ["Rebotar los codos.", "Arquear la espalda baja."]
      },
      {
        name: "Remo con mancuerna",
        block: "Fuerza A",
        equipment: "Mancuerna",
        sets: "4",
        reps: "10 c/lado",
        rest: 75,
        work: 55,
        suggestedWeight: "Mancuerna retadora",
        muscles: ["Dorsal", "Romboides", "Bíceps"],
        cues: ["Tirá el codo hacia la cadera.", "Torso estable, cuello largo."],
        commonMistakes: ["Girar el torso.", "Encoger hombro hacia la oreja."]
      },
      {
        name: "Peso muerto rumano",
        block: "Fuerza A",
        equipment: "Mancuernas",
        sets: "3",
        reps: "10-12",
        rest: 75,
        work: 55,
        suggestedWeight: "Mancuernas moderadas",
        muscles: ["Isquios", "Glúteos", "Erectores"],
        cues: ["Cadera atrás como cerrando una puerta.", "Espalda neutra y mancuernas cerca."],
        commonMistakes: ["Convertirlo en sentadilla.", "Buscar el piso perdiendo postura."]
      },
      {
        name: "Press militar",
        block: "Fuerza A",
        equipment: "Mancuernas",
        sets: "3",
        reps: "8-10",
        rest: 75,
        work: 45,
        suggestedWeight: "Mancuernas controlables",
        muscles: ["Hombros", "Tríceps", "Core"],
        cues: ["Costillas abajo.", "Terminá con bíceps cerca de orejas."],
        commonMistakes: ["Arquear lumbar.", "Empujar la cabeza hacia adelante."]
      },
      {
        name: "Plancha",
        block: "Core",
        equipment: "Mat",
        sets: "3",
        reps: "30-45s",
        rest: 45,
        work: 40,
        suggestedWeight: "Peso corporal",
        muscles: ["Core", "Glúteos", "Hombros"],
        cues: ["Glúteos activos.", "Línea recta de cabeza a talones."],
        commonMistakes: ["Cadera hundida.", "Aguantar aire."]
      },
      {
        name: "Kettlebell swing",
        block: "Finisher",
        equipment: "KB 12 kg",
        sets: "4",
        reps: "30s trabajo",
        rest: 30,
        work: 30,
        suggestedWeight: "KB 12 kg",
        muscles: ["Glúteos", "Isquios", "Core"],
        cues: ["Es bisagra, no sentadilla.", "La cadera impulsa la campana."],
        commonMistakes: ["Levantar con brazos.", "Perder neutralidad lumbar."]
      }
    ]
  },
  {
    id: "martes",
    day: "Martes",
    type: "Cardio + Core",
    duration: "30-40 min",
    objective: "Mejorar capacidad cardiovascular y abdomen",
    intensity: "6-8/10",
    equipment: "Cuerda + rueda + mat",
    note: "Cuerda 30s/30s. Rueda con control lumbar.",
    exercises: [
      ...warmup,
      {
        name: "Cuerda intervalos",
        block: "Cardio",
        equipment: "Cuerda",
        sets: "12",
        reps: "30s trabajo",
        rest: 30,
        work: 30,
        suggestedWeight: "Peso corporal",
        muscles: ["Pantorrillas", "Core", "Sistema cardiovascular"],
        cues: ["Muñecas relajadas.", "Rebote bajo y constante."],
        commonMistakes: ["Saltar muy alto.", "Aterrizar con ruido."]
      },
      {
        name: "Dead bug",
        block: "Core",
        equipment: "Mat",
        sets: "3",
        reps: "10 c/lado",
        rest: 40,
        work: 45,
        suggestedWeight: "Sin carga",
        muscles: ["Core profundo", "Flexores de cadera"],
        cues: ["Lumbar pegada al piso.", "Exhalá al extender pierna y brazo."],
        commonMistakes: ["Arquear lumbar.", "Mover rápido sin control."]
      },
      {
        name: "Plancha lateral",
        block: "Core",
        equipment: "Mat",
        sets: "3",
        reps: "20-30s c/lado",
        rest: 40,
        work: 30,
        suggestedWeight: "Peso corporal",
        muscles: ["Oblicuos", "Glúteo medio", "Hombro"],
        cues: ["Cadera arriba.", "Cuerpo en una línea."],
        commonMistakes: ["Hombro colapsado.", "Rotar el pecho hacia el piso."]
      },
      {
        name: "Rueda abdominal desde rodillas",
        block: "Core",
        equipment: "Rueda + mat",
        sets: "3",
        reps: "5-8",
        rest: 55,
        work: 35,
        suggestedWeight: "Peso corporal",
        muscles: ["Recto abdominal", "Dorsal", "Core profundo"],
        cues: ["Costillas abajo.", "Llegá solo hasta donde controles la lumbar."],
        commonMistakes: ["Hundir la espalda baja.", "Ir demasiado lejos."]
      }
    ]
  },
  {
    id: "miercoles",
    day: "Miércoles",
    type: "Fuerza B",
    duration: "40-50 min",
    objective: "Pierna, espalda, hombro y brazos",
    intensity: "7/10",
    equipment: "Mancuernas + ligas + KB",
    note: "Zancadas controladas. Nada de ego.",
    exercises: [
      ...warmup,
      {
        name: "Zancada hacia atrás",
        block: "Fuerza B",
        equipment: "Mancuernas",
        sets: "3",
        reps: "8-10 c/pierna",
        rest: 75,
        work: 55,
        suggestedWeight: "Mancuernas ligeras a moderadas",
        muscles: ["Glúteos", "Cuádriceps", "Core"],
        cues: ["Paso atrás amplio.", "Tronco estable y mirada al frente."],
        commonMistakes: ["Golpear la rodilla al piso.", "Empujar con la pierna trasera."]
      },
      {
        name: "Remo con liga o mancuerna",
        block: "Fuerza B",
        equipment: "Liga o mancuerna",
        sets: "4",
        reps: "12",
        rest: 75,
        work: 50,
        suggestedWeight: "Liga negra o mancuerna",
        muscles: ["Espalda media", "Dorsal", "Bíceps"],
        cues: ["Apretá espalda al final.", "Hombros lejos de orejas."],
        commonMistakes: ["Tirar con cuello.", "Perder tensión de la liga."]
      },
      {
        name: "Press hombro",
        block: "Fuerza B",
        equipment: "KB o mancuernas",
        sets: "3",
        reps: "8-10",
        rest: 75,
        work: 45,
        suggestedWeight: "KB 12 kg o mancuernas",
        muscles: ["Deltoides", "Tríceps", "Core"],
        cues: ["Bajada lenta.", "Abdomen firme antes de empujar."],
        commonMistakes: ["Inclinarse hacia atrás.", "Bloquear costillas afuera."]
      },
      {
        name: "Puente de glúteo",
        block: "Fuerza B",
        equipment: "Mancuerna",
        sets: "4",
        reps: "12-15",
        rest: 60,
        work: 45,
        suggestedWeight: "Mancuerna sobre cadera",
        muscles: ["Glúteos", "Isquios", "Core"],
        cues: ["Pausa arriba 1 segundo.", "Mentón ligeramente recogido."],
        commonMistakes: ["Subir con lumbar.", "Separar demasiado los pies."]
      },
      {
        name: "Curl bíceps",
        block: "Brazos",
        equipment: "Mancuernas",
        sets: "3",
        reps: "10-12",
        rest: 50,
        work: 40,
        suggestedWeight: "Mancuernas controlables",
        muscles: ["Bíceps", "Antebrazo"],
        cues: ["Codos quietos.", "Bajá completo sin perder tensión."],
        commonMistakes: ["Balancear el cuerpo.", "Cortar el rango."]
      },
      {
        name: "Extensión tríceps",
        block: "Brazos",
        equipment: "Liga",
        sets: "3",
        reps: "12-15",
        rest: 50,
        work: 40,
        suggestedWeight: "Liga media o negra",
        muscles: ["Tríceps", "Core"],
        cues: ["Codos cerca.", "Terminá extendiendo fuerte sin mover hombros."],
        commonMistakes: ["Abrir codos.", "Perder tensión al subir."]
      }
    ]
  },
  {
    id: "jueves",
    day: "Jueves",
    type: "Movilidad + cardio suave",
    duration: "30-45 min",
    objective: "Recuperar, caminar y soltar articulaciones",
    intensity: "4-5/10",
    equipment: "Foam roller + mat",
    note: "Día para recuperar y llegar fuerte al viernes.",
    exercises: [
      {
        name: "Caminata rápida",
        block: "Cardio suave",
        equipment: "Sin equipo",
        sets: "1",
        reps: "20-30 min",
        rest: 0,
        work: 180,
        suggestedWeight: "Ritmo conversacional",
        muscles: ["Piernas", "Sistema cardiovascular"],
        cues: ["Respirá fluido.", "Postura alta y paso constante."],
        commonMistakes: ["Convertirlo en sprint.", "Caminar mirando al piso."]
      },
      {
        name: "Movilidad de cadera",
        block: "Movilidad",
        equipment: "Mat",
        sets: "2",
        reps: "60s c/lado",
        rest: 20,
        work: 60,
        suggestedWeight: "Sin carga",
        muscles: ["Cadera", "Glúteos", "Aductores"],
        cues: ["Rango cómodo.", "Respirá hacia la zona tensa."],
        commonMistakes: ["Forzar dolor.", "Rebotar al final del rango."]
      },
      {
        name: "Foam roller",
        block: "Recuperación",
        equipment: "Foam roller",
        sets: "1",
        reps: "6-8 min",
        rest: 0,
        work: 120,
        suggestedWeight: "Presión moderada",
        muscles: ["Cuádriceps", "Glúteos", "Espalda alta"],
        cues: ["Movimientos lentos.", "Pausá en puntos tensos sin dolor agudo."],
        commonMistakes: ["Rodar articulaciones.", "Apretar tanto que cambiás la respiración."]
      },
      {
        name: "Respiración diafragmática",
        block: "Recuperación",
        equipment: "Mat",
        sets: "1",
        reps: "4 min",
        rest: 0,
        work: 180,
        suggestedWeight: "Sin carga",
        muscles: ["Diafragma", "Core profundo"],
        cues: ["Inhalá por nariz.", "Exhalá largo y bajá pulsaciones."],
        commonMistakes: ["Respirar solo con pecho.", "Acelerar el ritmo."]
      }
    ]
  },
  {
    id: "viernes",
    day: "Viernes",
    type: "Fuerza Metabólica",
    duration: "40-50 min",
    objective: "Combinar fuerza, sudor y acondicionamiento",
    intensity: "8/10",
    equipment: "KB + mancuernas + cuerda",
    note: "Circuitos por rondas. La técnica manda sobre la velocidad.",
    exercises: [
      ...warmup,
      {
        name: "Circuito: KB swing",
        block: "Circuito full body",
        equipment: "KB 12 kg",
        sets: "4 rondas",
        reps: "30s",
        rest: 30,
        work: 30,
        suggestedWeight: "KB 12 kg",
        muscles: ["Glúteos", "Isquios", "Core"],
        cues: ["Cadera explosiva.", "Brazos como ganchos relajados."],
        commonMistakes: ["Agacharse demasiado.", "Levantar la KB con hombros."]
      },
      {
        name: "Circuito: sentadilla con mancuerna",
        block: "Circuito full body",
        equipment: "Mancuerna",
        sets: "4 rondas",
        reps: "12 reps",
        rest: 30,
        work: 40,
        suggestedWeight: "Mancuerna moderada",
        muscles: ["Piernas", "Glúteos", "Core"],
        cues: ["Ritmo constante.", "Respirá antes de cada repetición difícil."],
        commonMistakes: ["Apurarse perdiendo profundidad.", "Cargar peso en puntas."]
      },
      {
        name: "Circuito: press con mancuernas",
        block: "Circuito full body",
        equipment: "Mancuernas",
        sets: "4 rondas",
        reps: "10 reps",
        rest: 30,
        work: 40,
        suggestedWeight: "Mancuernas ligeras",
        muscles: ["Pecho", "Hombros", "Tríceps"],
        cues: ["Controlá bajada.", "No bloqueés respiración."],
        commonMistakes: ["Elegir demasiado peso.", "Perder estabilidad de muñeca."]
      },
      {
        name: "Circuito: remo",
        block: "Circuito full body",
        equipment: "Mancuerna o liga",
        sets: "4 rondas",
        reps: "12 reps",
        rest: 30,
        work: 40,
        suggestedWeight: "Carga moderada",
        muscles: ["Espalda", "Bíceps", "Core"],
        cues: ["Codo hacia atrás.", "Torso firme."],
        commonMistakes: ["Hacer tirones bruscos.", "Redondear espalda."]
      },
      {
        name: "Circuito: plancha",
        block: "Circuito full body",
        equipment: "Mat",
        sets: "4 rondas",
        reps: "30s",
        rest: 30,
        work: 30,
        suggestedWeight: "Peso corporal",
        muscles: ["Core", "Hombros", "Glúteos"],
        cues: ["Piso lejos con antebrazos.", "Glúteos activos."],
        commonMistakes: ["Cadera alta.", "Mirar hacia adelante."]
      },
      {
        name: "Finisher: cuerda",
        block: "Finisher",
        equipment: "Cuerda",
        sets: "6",
        reps: "30s trabajo",
        rest: 30,
        work: 30,
        suggestedWeight: "Peso corporal",
        muscles: ["Pantorrillas", "Core", "Cardio"],
        cues: ["Ligero y silencioso.", "Ritmo sostenible."],
        commonMistakes: ["Tensar hombros.", "Perder control por ir al máximo."]
      }
    ]
  },
  {
    id: "sabado",
    day: "Sábado",
    type: "Opcional",
    duration: "30-60 min",
    objective: "Acelerar progreso sin sobrecargar",
    intensity: "5-8/10",
    equipment: "Caminata, fútbol o circuito",
    note: "Si hay fútbol, cuenta como cardio intenso.",
    exercises: []
  },
  {
    id: "domingo",
    day: "Domingo",
    type: "Descanso",
    duration: "Libre",
    objective: "Recuperación real",
    intensity: "1-2/10",
    equipment: "Foam roller opcional",
    note: "Dormir, hidratarse y preparar la semana.",
    exercises: []
  }
];

export const progressMetrics = [
  { label: "Peso", value: "87 kg", target: "Bajar gradual" },
  { label: "Cintura", value: "Medir semanal", target: "Reducir cm" },
  { label: "Sesiones", value: "4-5/sem", target: "Constancia" },
  { label: "Pasos", value: "7k-10k", target: "Promedio diario" },
  { label: "Sueño", value: "7-8 h", target: "Recuperación" },
  { label: "Energía", value: "3-5/5", target: "Carga sostenible" }
];

export const rules = [
  "Calentamiento obligatorio de 6-8 min.",
  "Trabajá en RPE 7/10 salvo finisher.",
  "Subí peso o reps cuando completes el rango con buena técnica.",
  "Déficit calórico moderado: el entrenamiento ayuda, la comida manda.",
  "Meta base: 7.000-10.000 pasos diarios."
];
