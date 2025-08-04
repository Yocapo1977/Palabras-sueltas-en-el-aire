export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
  updatedAt: Date
}

export interface Genre {
  id: string
  name: string
  description: string
  style: string
  createdAt: Date
  updatedAt: Date
}

export interface Work {
  id: string
  title: string
  content: string
  genreId: string
  userId: string
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
  genre: Genre
  user: User
}

export interface CreateWorkData {
  title: string
  content: string
  genreId: string
}

export interface UpdateWorkData {
  title?: string
  content?: string
  genreId?: string
  isPublished?: boolean
}

export interface AuthData {
  email: string
  password: string
}

export interface RegisterData extends AuthData {
  name: string
  confirmPassword: string
}

// Los 20 géneros literarios con sus estilos
export const LITERARY_GENRES: Omit<Genre, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Novela',
    description: 'Narrativa extensa con desarrollo de personajes y trama compleja',
    style: 'Narrativa en prosa con capítulos, desarrollo de personajes, diálogos y descripciones detalladas'
  },
  {
    name: 'Cuento',
    description: 'Narrativa breve con trama concentrada',
    style: 'Narrativa concisa con inicio, desarrollo y desenlace rápidos'
  },
  {
    name: 'Poesía',
    description: 'Expresión artística mediante versos y ritmo',
    style: 'Versos libres o estructurados, metáforas, imágenes poéticas y ritmo'
  },
  {
    name: 'Ensayo',
    description: 'Reflexión personal sobre un tema específico',
    style: 'Prosa argumentativa con tesis, desarrollo y conclusiones'
  },
  {
    name: 'Teatro',
    description: 'Obra dramática para representación escénica',
    style: 'Diálogos, acotaciones, actos y escenas'
  },
  {
    name: 'Biografía',
    description: 'Relato de la vida de una persona real',
    style: 'Narrativa cronológica con datos históricos y personales'
  },
  {
    name: 'Autobiografía',
    description: 'Relato de la propia vida',
    style: 'Narrativa en primera persona con reflexiones personales'
  },
  {
    name: 'Memorias',
    description: 'Recuerdos y experiencias personales',
    style: 'Narrativa subjetiva con enfoque en experiencias específicas'
  },
  {
    name: 'Crónica',
    description: 'Relato de eventos reales con estilo periodístico',
    style: 'Narrativa objetiva con datos, fechas y testimonios'
  },
  {
    name: 'Fábula',
    description: 'Relato breve con moraleja y personajes animales',
    style: 'Narrativa alegórica con personajes antropomórficos y enseñanza'
  },
  {
    name: 'Leyenda',
    description: 'Relato tradicional con elementos fantásticos',
    style: 'Narrativa popular con elementos sobrenaturales y tradición oral'
  },
  {
    name: 'Mito',
    description: 'Relato tradicional sobre dioses y héroes',
    style: 'Narrativa simbólica con elementos divinos y explicación del mundo'
  },
  {
    name: 'Ciencia Ficción',
    description: 'Narrativa con elementos científicos y tecnológicos',
    style: 'Narrativa especulativa con tecnología avanzada y mundos futuros'
  },
  {
    name: 'Fantasía',
    description: 'Narrativa con elementos mágicos y sobrenaturales',
    style: 'Narrativa imaginativa con magia, criaturas fantásticas y mundos alternativos'
  },
  {
    name: 'Terror',
    description: 'Narrativa que genera miedo y suspense',
    style: 'Narrativa atmosférica con elementos perturbadores y tensión psicológica'
  },
  {
    name: 'Romance',
    description: 'Narrativa centrada en relaciones amorosas',
    style: 'Narrativa emocional con desarrollo de relaciones y sentimientos'
  },
  {
    name: 'Misterio',
    description: 'Narrativa con enigma o crimen por resolver',
    style: 'Narrativa detectivesca con pistas, sospechosos y resolución'
  },
  {
    name: 'Aventura',
    description: 'Narrativa con acción y viajes',
    style: 'Narrativa dinámica con acción, peligros y superación de obstáculos'
  },
  {
    name: 'Histórica',
    description: 'Narrativa ambientada en épocas pasadas',
    style: 'Narrativa con precisión histórica, costumbres y contextos del pasado'
  },
  {
    name: 'Policíaca',
    description: 'Narrativa sobre investigación de crímenes',
    style: 'Narrativa detectivesca con procedimientos policiales y resolución de casos'
  }
]