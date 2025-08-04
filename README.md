# Literary Works App

Una aplicación completa para editar, guardar y exportar obras literarias con 20 géneros diferentes, cada uno con su estilo de escritura específico.

## 🚀 Características

- **20 Géneros Literarios**: Desde novela hasta poesía, cada género tiene su estilo de escritura específico
- **Sistema de Usuarios**: Registro seguro y gestión personal de obras
- **Editor Avanzado**: Interfaz intuitiva para crear y editar obras
- **Exportación**: Exporta tus obras en PDF y TXT
- **Dashboard Personal**: Gestiona todas tus obras desde un panel central
- **Diseño Responsive**: Funciona perfectamente en web y móvil
- **Autenticación Segura**: Sistema de login/registro con NextAuth

## 📋 Géneros Disponibles

1. **Novela** - Narrativa extensa con desarrollo de personajes
2. **Cuento** - Narrativa breve con trama concentrada
3. **Poesía** - Expresión artística mediante versos
4. **Ensayo** - Reflexión personal sobre un tema
5. **Teatro** - Obra dramática para representación
6. **Biografía** - Relato de la vida de una persona
7. **Autobiografía** - Relato de la propia vida
8. **Memorias** - Recuerdos y experiencias personales
9. **Crónica** - Relato de eventos reales
10. **Fábula** - Relato breve con moraleja
11. **Leyenda** - Relato tradicional con elementos fantásticos
12. **Mito** - Relato sobre dioses y héroes
13. **Ciencia Ficción** - Narrativa con elementos científicos
14. **Fantasía** - Narrativa con elementos mágicos
15. **Terror** - Narrativa que genera miedo
16. **Romance** - Narrativa centrada en relaciones amorosas
17. **Misterio** - Narrativa con enigma por resolver
18. **Aventura** - Narrativa con acción y viajes
19. **Histórica** - Narrativa ambientada en épocas pasadas
20. **Policíaca** - Narrativa sobre investigación de crímenes

## 🛠️ Tecnologías

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Base de Datos**: PostgreSQL con Prisma ORM
- **Autenticación**: NextAuth.js
- **Deployment**: Vercel (recomendado)

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ 
- PostgreSQL
- npm o yarn

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd literary-works-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/literary_works_db"
NEXTAUTH_SECRET="tu-clave-secreta-aqui"
NEXTAUTH_URL="http://localhost:3000"
```

### 4. Configurar la base de datos

```bash
# Generar el cliente de Prisma
npx prisma generate

# Ejecutar las migraciones
npx prisma db push

# Inicializar los géneros literarios
curl -X POST http://localhost:3000/api/genres
```

### 5. Ejecutar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🚀 Deployment

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en el dashboard de Vercel
3. Deploy automático en cada push

### Variables de entorno para producción

```env
DATABASE_URL="tu-url-de-postgresql"
NEXTAUTH_SECRET="clave-secreta-segura"
NEXTAUTH_URL="https://tu-dominio.com"
```

## 📱 Funcionalidades Principales

### Para Usuarios

- **Registro/Login**: Sistema de autenticación seguro
- **Dashboard**: Vista general de todas las obras
- **Editor**: Crear y editar obras con vista previa
- **Exportación**: Descargar obras en PDF y TXT
- **Gestión**: Editar, eliminar y publicar obras

### Para Administradores

- **Gestión de Géneros**: Los 20 géneros están predefinidos
- **Estadísticas**: Contador de palabras, caracteres y párrafos
- **Estilos de Escritura**: Cada género tiene su guía específica

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start

# Linting
npm run lint

# Type checking
npm run type-check
```

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── api/               # APIs
│   ├── auth/              # Páginas de autenticación
│   ├── dashboard/         # Dashboard principal
│   ├── genres/            # Página de géneros
│   └── works/             # Gestión de obras
├── components/            # Componentes React
├── lib/                   # Utilidades y configuración
└── types/                 # Tipos TypeScript
```

## 🔒 Seguridad

- Autenticación con NextAuth.js
- Contraseñas encriptadas con bcrypt
- Validación de datos en frontend y backend
- Protección de rutas API
- Sanitización de inputs

## 🎨 Diseño

- **Responsive**: Funciona en desktop, tablet y móvil
- **Accesible**: Cumple estándares de accesibilidad
- **Moderno**: UI/UX con Tailwind CSS
- **Intuitivo**: Navegación clara y fácil de usar

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:

1. Revisa la documentación
2. Busca en los issues existentes
3. Crea un nuevo issue con detalles del problema

## 🚀 Roadmap

- [ ] App móvil con React Native
- [ ] Colaboración en tiempo real
- [ ] Biblioteca de plantillas
- [ ] Análisis de escritura con IA
- [ ] Publicación directa en plataformas
- [ ] Sistema de versionado de obras
- [ ] Backup automático en la nube 
