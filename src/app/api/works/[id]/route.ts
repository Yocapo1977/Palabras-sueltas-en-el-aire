import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET - Obtener obra específica
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: 'No autorizado' },
        { status: 401 }
      )
    }

    const work = await prisma.work.findFirst({
      where: {
        id: params.id,
        userId: session.user.id
      },
      include: {
        genre: true
      }
    })

    if (!work) {
      return NextResponse.json(
        { message: 'Obra no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(work)
  } catch (error) {
    console.error('Error obteniendo obra:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// PUT - Actualizar obra
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: 'No autorizado' },
        { status: 401 }
      )
    }

    const { title, content, genreId, isPublished } = await request.json()

    // Verificar que la obra existe y pertenece al usuario
    const existingWork = await prisma.work.findFirst({
      where: {
        id: params.id,
        userId: session.user.id
      }
    })

    if (!existingWork) {
      return NextResponse.json(
        { message: 'Obra no encontrada' },
        { status: 404 }
      )
    }

    // Si se está cambiando el género, verificar que existe
    if (genreId) {
      const genre = await prisma.genre.findUnique({
        where: { id: genreId }
      })

      if (!genre) {
        return NextResponse.json(
          { message: 'Género no válido' },
          { status: 400 }
        )
      }
    }

    // Actualizar obra
    const updatedWork = await prisma.work.update({
      where: {
        id: params.id
      },
      data: {
        title: title || undefined,
        content: content || undefined,
        genreId: genreId || undefined,
        isPublished: isPublished !== undefined ? isPublished : undefined,
      },
      include: {
        genre: true
      }
    })

    return NextResponse.json(updatedWork)
  } catch (error) {
    console.error('Error actualizando obra:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// DELETE - Eliminar obra
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: 'No autorizado' },
        { status: 401 }
      )
    }

    // Verificar que la obra existe y pertenece al usuario
    const existingWork = await prisma.work.findFirst({
      where: {
        id: params.id,
        userId: session.user.id
      }
    })

    if (!existingWork) {
      return NextResponse.json(
        { message: 'Obra no encontrada' },
        { status: 404 }
      )
    }

    // Eliminar obra
    await prisma.work.delete({
      where: {
        id: params.id
      }
    })

    return NextResponse.json(
      { message: 'Obra eliminada exitosamente' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error eliminando obra:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}