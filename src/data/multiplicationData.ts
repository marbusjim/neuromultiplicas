import { TableItem, Mascot, Badge, Accessory } from '../types';

export const MASCOTS: Mascot[] = [
  {
    id: 'niko',
    name: 'Niko',
    title: 'El Zorro Explorador 🦊',
    avatar: '🦊',
    color: 'from-amber-400 to-orange-500',
    catchphrase: '¡Las multiplicaciones son superpoderes para tu cerebro!',
    personality: 'Curioso y aventurero. Le encanta buscar patrones mágicos.'
  },
  {
    id: 'lumi',
    name: 'Lumi',
    title: 'La Estrella Brillante ⭐',
    avatar: '⭐',
    color: 'from-yellow-300 to-amber-400',
    catchphrase: '¡Conecta tus neuronas como constelaciones en el cielo!',
    personality: 'Amorosa y motivadora. Cree en tu memoria infinita.'
  },
  {
    id: 'pixel',
    name: 'Pixel',
    title: 'El Robot del Ritmo 🤖',
    avatar: '🤖',
    color: 'from-cyan-400 to-blue-600',
    catchphrase: '¡Bip bup! Cada tabla tiene su propia melodía y ritmo.',
    personality: 'Musical y lógico. Transforma números en canciones pegadizas.'
  },
  {
    id: 'sabio',
    name: 'Profesor Sabio',
    title: 'El Búho Neurocientífico 🦉',
    avatar: '🦉',
    color: 'from-emerald-400 to-teal-600',
    catchphrase: '¡Si visualizas los grupos en tu mente, nunca lo olvidarás!',
    personality: 'Experto en memoria visual, trucos de manos y atajos mentales.'
  }
];

export const ACCESSORIES: Accessory[] = [
  { id: 'hat_cap', name: 'Gorra Espacial', icon: '🧢', type: 'hat', costGems: 15, unlocked: true },
  { id: 'hat_crown', name: 'Corona de Genio', icon: '👑', type: 'hat', costGems: 50, unlocked: false },
  { id: 'glasses_magic', name: 'Gafas de Rayos X', icon: '👓', type: 'glasses', costGems: 30, unlocked: false },
  { id: 'cape_hero', name: 'Capa de Superhéroe', icon: '🦸‍♂️', type: 'cape', costGems: 45, unlocked: false },
  { id: 'rocket_boost', name: 'Mochila Cohete', icon: '🚀', type: 'badge', costGems: 60, unlocked: false },
  { id: 'magic_wand', name: 'Varita de Números', icon: '🪄', type: 'badge', costGems: 75, unlocked: false },
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'first_steps',
    title: 'Primer Gran Paso',
    description: 'Completa tu primera práctica de multiplicación con éxito.',
    icon: '🌱',
    category: 'mastery',
    unlocked: true,
    unlockedAt: '2026-08-19'
  },
  {
    id: 'visual_master',
    title: 'Mago de las Matrices',
    description: 'Construye 5 matrices visuales en el Taller de Grupos.',
    icon: '🧩',
    category: 'neuro',
    unlocked: false
  },
  {
    id: 'table_5_hero',
    title: 'El Reloj del Cinco',
    description: 'Domina la tabla del 5 con 3 estrellas completas.',
    icon: '⏰',
    category: 'mastery',
    unlocked: false
  },
  {
    id: 'finger_trick_9',
    title: 'El Secreto del Nueve',
    description: 'Descubre el truco de manos del 9 en la Neuro-Guía.',
    icon: '🖐️',
    category: 'neuro',
    unlocked: false
  },
  {
    id: 'pythagoras_explorer',
    title: 'Explorador Pitagórico',
    description: 'Encuentra las 10 diagonales cuadradas en el Mapa Secreto.',
    icon: '🗺️',
    category: 'mastery',
    unlocked: false
  },
  {
    id: 'streak_3_days',
    title: 'Neuronas en Fuego',
    description: 'Mantén una racha de práctica de 3 días consecutivos.',
    icon: '🔥',
    category: 'streak',
    unlocked: false
  },
  {
    id: 'music_beat_master',
    title: 'Rey del Compás',
    description: 'Canta y completa una canción de tablas sin equivocarte.',
    icon: '🎵',
    category: 'speed',
    unlocked: false
  },
  {
    id: 'multiplication_champ',
    title: 'Gran Maestro del 1 al 12',
    description: 'Alcanza la maestría de oro en todas las tablas.',
    icon: '🏆',
    category: 'mastery',
    unlocked: false
  }
];

export const MULTIPLICATION_TABLES: Record<number, TableItem> = {
  1: {
    number: 1,
    title: 'Tabla del 1: El Espejo Mágico',
    color: 'emerald',
    bgGradient: 'from-emerald-500 to-teal-600',
    accentColor: '#10b981',
    badgeName: 'Guardián del Espejo',
    neuroTrick: {
      title: 'El Efecto Espejo (Identidad)',
      description: 'Cualquier número multiplicado por 1 se mira al espejo y se ve a sí mismo sin cambiar: 1 × N = N.',
      visualHint: '1 grupo de cualquier objeto es igual a ese mismo número de objetos.'
    },
    songLyric: {
      verse: 'Uno por uno es uno, qué facilito es,\nuno por dos son dos, ¡y marchamos a la vez!',
      rhyme: '¡El uno es un espejo que todo lo refleja!',
      bpm: 100
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 1 * (i + 1),
      visualGroup: '⭐',
      visualDescription: `1 grupo de ${i + 1} estrellas`
    }))
  },
  2: {
    number: 2,
    title: 'Tabla del 2: El Doble Saltarín',
    color: 'blue',
    bgGradient: 'from-blue-500 to-indigo-600',
    accentColor: '#3b82f6',
    badgeName: 'Maestro de los Pares',
    neuroTrick: {
      title: 'El Superpoder de los Pares (Dobles)',
      description: 'Multiplicar por 2 es sumar el número consigo mismo (el doble). Siempre termina en número par: 0, 2, 4, 6 u 8.',
      visualHint: 'Imagina pares de zapatos 👟👟 o alas de mariposa 🦋.'
    },
    songLyric: {
      verse: 'Dos, cuatro, seis y ocho, brinca como un conejo,\ndiez y doce ya verás, ¡nunca te quedarás atrás!',
      rhyme: '¡Pisar de dos en dos, qué gran ritmo tengo yo!',
      bpm: 110
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 2 * (i + 1),
      visualGroup: '👟',
      visualDescription: `2 grupos de ${i + 1} zapatos`
    }))
  },
  3: {
    number: 3,
    title: 'Tabla del 3: Los Triángulos Mágicos',
    color: 'amber',
    bgGradient: 'from-amber-500 to-orange-600',
    accentColor: '#f59e0b',
    badgeName: 'Viajero de los Tríos',
    neuroTrick: {
      title: 'El Ritmo de los 3 Pasos',
      description: 'Suma de dígitos mágica: si sumas las cifras de cualquier resultado del 3 (ej. 3×8=24 -> 2+4=6), la suma siempre da 3, 6 o 9.',
      visualHint: 'Visualiza triángulos con sus 3 puntas 🔺 o tréboles de 3 hojas ☘️.'
    },
    songLyric: {
      verse: 'Tres por tres son nueve, giramos sin parar,\ncon tres por cuatro doce nos vamos a bailar.',
      rhyme: '¡Tres, seis, nueve, la música nos mueve!',
      bpm: 115
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 3 * (i + 1),
      visualGroup: '☘️',
      visualDescription: `3 grupos de ${i + 1} tréboles`
    }))
  },
  4: {
    number: 4,
    title: 'Tabla del 4: El Doble del Doble',
    color: 'violet',
    bgGradient: 'from-violet-500 to-purple-600',
    accentColor: '#8b5cf6',
    badgeName: 'Piloto de las 4 Ruedas',
    neuroTrick: {
      title: 'El Atajo Neuro: Doble del Doble',
      description: 'Para multiplicar por 4, duplica el número y vuelve a duplicarlo. Ej: 4 × 7 -> Doble de 7 es 14, doble de 14 es 28.',
      visualHint: 'Imagina las 4 patas de un lindo perrito 🐶 o las 4 ruedas de un auto 🚗.'
    },
    songLyric: {
      verse: 'Cuatro por cuatro dieciséis, un coche conduciréis,\ncuatro por cinco veinte, ¡qué lista está la gente!',
      rhyme: '¡Doble y doble otra vez, lo resuelves en un dos por tres!',
      bpm: 120
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 4 * (i + 1),
      visualGroup: '🚗',
      visualDescription: `4 grupos de ${i + 1} autos`
    }))
  },
  5: {
    number: 5,
    title: 'Tabla del 5: La Mano del Reloj',
    color: 'rose',
    bgGradient: 'from-rose-500 to-pink-600',
    accentColor: '#f43f5e',
    badgeName: 'Capitán de los 5 Minutos',
    neuroTrick: {
      title: 'El Patrón 0 y 5 (El Reloj de Manecillas)',
      description: '¡Los resultados siempre terminan en 5 (si multiplicas impar) o en 0 (si multiplicas par)! Coincide exacto con los minutos del reloj.',
      visualHint: 'Usa los 5 dedos de tu mano 🖐️ o las manecillas del reloj ⏱️.'
    },
    songLyric: {
      verse: 'Cinco, diez, quince, veinte, cantan todos con su mente,\nveinticinco y treinta ya, ¡la alegría brillará!',
      rhyme: '¡Cinco deditos en la mano, chocamos cinco, hermano!',
      bpm: 110
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 5 * (i + 1),
      visualGroup: '🖐️',
      visualDescription: `5 grupos de ${i + 1} manos`
    }))
  },
  6: {
    number: 6,
    title: 'Tabla del 6: El Insecto de 6 Patas',
    color: 'cyan',
    bgGradient: 'from-cyan-500 to-blue-600',
    accentColor: '#06b6d4',
    badgeName: 'Explorador del Panal',
    neuroTrick: {
      title: 'La Rima de los Pares',
      description: 'Cuando multiplicas 6 por un número par, el resultado siempre termina en ese mismo número: 6×2=12, 6×4=24, 6×6=36, 6×8=48.',
      visualHint: 'Las celdas de un panal de abejas 🐝 tienen 6 lados perfectos.'
    },
    songLyric: {
      verse: 'Seis por seis son treinta y seis, volando lo veréis,\nseis por siete cuarenta y dos, qué alegre es nuestra voz.',
      rhyme: '¡Con seis patitas de hormiga, la matemática es mi amiga!',
      bpm: 115
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 6 * (i + 1),
      visualGroup: '🐝',
      visualDescription: `6 grupos de ${i + 1} abejitas`
    }))
  },
  7: {
    number: 7,
    title: 'Tabla del 7: El Arcoíris de la Suerte',
    color: 'indigo',
    bgGradient: 'from-indigo-500 to-purple-700',
    accentColor: '#6366f1',
    badgeName: 'Mago del Arcoíris',
    neuroTrick: {
      title: 'El Secreto 5 + 2',
      description: 'El 7 parece difícil, ¡pero 7 es 5 + 2! Multiplica por 5 y súmale la tabla del 2. Ej: 7×8 = (5×8) + (2×8) = 40 + 16 = 56.',
      visualHint: '7 colores del arcoíris 🌈 y 7 días de la semana 📅.'
    },
    songLyric: {
      verse: 'Siete por siete cuarenta y nueve, un rayo nos conmueve,\nsiete por ocho cincuenta y seis, ¡todos juntos aprenderéis!',
      rhyme: '¡Siete colores en el cielo, volamos hasta el vuelo!',
      bpm: 118
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 7 * (i + 1),
      visualGroup: '🌈',
      visualDescription: `7 grupos de ${i + 1} arcoíris`
    }))
  },
  8: {
    number: 8,
    title: 'Tabla del 8: El Pulpo del Doble-Doble-Doble',
    color: 'fuchsia',
    bgGradient: 'from-fuchsia-500 to-pink-600',
    accentColor: '#d946ef',
    badgeName: 'Capitán de los 8 Tentáculos',
    neuroTrick: {
      title: 'El Triple Doble: 2 × 2 × 2',
      description: 'Duplica 3 veces. Ej: 8 × 6 -> Doble de 6 es 12, doble de 12 es 24, doble de 24 es 48. ¡Tres saltos dobles!',
      visualHint: 'Un pulpo tiene 8 tentáculos nadando en el mar 🐙.'
    },
    songLyric: {
      verse: 'Ocho por ocho sesenta y cuatro, baila en el teatro,\nocho por nueve setenta y dos, ¡le decimos adiós al error!',
      rhyme: '¡Ocho tentáculos al compás, multiplicando serás capaz!',
      bpm: 120
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 8 * (i + 1),
      visualGroup: '🐙',
      visualDescription: `8 grupos de ${i + 1} pulpos`
    }))
  },
  9: {
    number: 9,
    title: 'Tabla del 9: El Mago de los Dedos',
    color: 'orange',
    bgGradient: 'from-orange-500 to-red-600',
    accentColor: '#f97316',
    badgeName: 'Mago de las 10 Manos',
    neuroTrick: {
      title: 'El Increíble Truco de los Dedos',
      description: 'Extiende tus 10 dedos. Para 9 × 4, baja tu 4° dedo. Quedan 3 dedos a la izquierda y 6 a la derecha: ¡36! Además las cifras siempre suman 9 (3+6=9, 4+5=9).',
      visualHint: 'Baja el dedo correspondiente y lee decenas a la izquierda y unidades a la derecha 🖐️🖐️.'
    },
    songLyric: {
      verse: 'Nueve por nueve ochenta y uno, no se rinde ninguno,\nnueve por diez noventa da, ¡la magia del nueve acá está!',
      rhyme: '¡Baja tu dedito mágico y el resultado es fantástico!',
      bpm: 122
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 9 * (i + 1),
      visualGroup: '🪄',
      visualDescription: `9 grupos de ${i + 1} varitas mágicas`
    }))
  },
  10: {
    number: 10,
    title: 'Tabla del 10: El Cohete del Cero',
    color: 'teal',
    bgGradient: 'from-teal-500 to-emerald-700',
    accentColor: '#14b8a6',
    badgeName: 'Comandante Espacial del 10',
    neuroTrick: {
      title: 'El Atajo del Cero Veloz',
      description: 'Solo agrega un cero al final del número que estás multiplicando: 10 × 7 = 70, 10 × 12 = 120. ¡Velocidad luz!',
      visualHint: 'Visualiza un cohete 🚀 que aterriza con un cero extra 0.'
    },
    songLyric: {
      verse: 'Diez, veinte, treinta, cuarenta, el cohete vuela y aumenta,\ncincuenta, sesenta y setenta al fin, ¡llegamos hasta Saturno y su jardín!',
      rhyme: '¡Ponle un cero y a volar, qué fácil es multiplicar!',
      bpm: 110
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 10 * (i + 1),
      visualGroup: '🚀',
      visualDescription: `10 grupos de ${i + 1} cohetes`
    }))
  },
  11: {
    number: 11,
    title: 'Tabla del 11: Los Gemelos Mágicos',
    color: 'sky',
    bgGradient: 'from-sky-500 to-indigo-600',
    accentColor: '#0284c7',
    badgeName: 'Guardián de los Gemelos',
    neuroTrick: {
      title: 'El Espejo Gemelo (1 al 9)',
      description: 'Del 1 al 9, repites el mismo dígito dos veces: 11×3 = 33, 11×7 = 77. Para números mayores como 11×11 = 121.',
      visualHint: 'Dos dígitos gemelos caminando de la mano 👯.'
    },
    songLyric: {
      verse: 'Once por dos veintidós, cantamos a viva voz,\nonce por tres treinta y tres, los gemelos bailan otra vez.',
      rhyme: '¡Dos números gemelos sonriendo en el espejo!',
      bpm: 114
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 11 * (i + 1),
      visualGroup: '💎',
      visualDescription: `11 grupos de ${i + 1} gemas`
    }))
  },
  12: {
    number: 12,
    title: 'Tabla del 12: La Gran Docena de Maestría',
    color: 'purple',
    bgGradient: 'from-purple-600 to-indigo-800',
    accentColor: '#9333ea',
    badgeName: 'Emperador de la Docena',
    neuroTrick: {
      title: 'El Desglose 10 + 2',
      description: 'Multiplica por 10 y súmale la multiplicación por 2: 12 × 5 = (10×5) + (2×5) = 50 + 10 = 60.',
      visualHint: 'Una caja con una docena de deliciosas donas 🍩.'
    },
    songLyric: {
      verse: 'Doce por doce ciento cuarenta y cuatro,\nlo gritamos en grande y en el teatro,\n¡todas las tablas hemos conquistado,\nel gran trofeo nos hemos ganado!',
      rhyme: '¡Diez más dos es el poder, doce docenas vas a tener!',
      bpm: 120
    },
    items: Array.from({ length: 12 }, (_, i) => ({
      multiplier: i + 1,
      result: 12 * (i + 1),
      visualGroup: '🍩',
      visualDescription: `12 grupos de ${i + 1} rosquillas`
    }))
  }
};
