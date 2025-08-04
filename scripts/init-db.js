const { PrismaClient } = require('@prisma/client')
const { LITERARY_GENRES } = require('../src/types')

const prisma = new PrismaClient()

async function main() {
  console.log('Inicializando base de datos...')

  // Verificar si ya existen géneros
  const existingGenres = await prisma.genre.count()
  
  if (existingGenres > 0) {
    console.log('Los géneros ya han sido inicializados.')
    return
  }

  // Crear los 20 géneros literarios
  console.log('Creando géneros literarios...')
  
  for (const genre of LITERARY_GENRES) {
    await prisma.genre.create({
      data: genre
    })
    console.log(`✓ Género "${genre.name}" creado`)
  }

  console.log(`\n✅ ${LITERARY_GENRES.length} géneros literarios creados exitosamente`)
  console.log('\nBase de datos inicializada correctamente.')
}

main()
  .catch((e) => {
    console.error('Error inicializando la base de datos:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })