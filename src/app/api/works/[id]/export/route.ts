import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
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

    const { format } = await request.json()

    // Obtener la obra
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

    let content = ''
    let filename = `${work.title}.${format}`
    let contentType = ''

    if (format === 'txt') {
      content = `${work.title}\n\nGénero: ${work.genre.name}\n\n${work.content}`
      contentType = 'text/plain'
    } else if (format === 'pdf') {
      // Para PDF, creamos un HTML que se puede convertir
      content = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>${work.title}</title>
          <style>
            body { font-family: 'Times New Roman', serif; line-height: 1.6; margin: 40px; }
            h1 { color: #333; border-bottom: 2px solid #333; padding-bottom: 10px; }
            .metadata { color: #666; margin-bottom: 30px; }
            .content { white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <h1>${work.title}</h1>
          <div class="metadata">
            <p><strong>Género:</strong> ${work.genre.name}</p>
            <p><strong>Estilo de escritura:</strong> ${work.genre.style}</p>
            <p><strong>Fecha de exportación:</strong> ${new Date().toLocaleDateString('es-ES')}</p>
          </div>
          <div class="content">${work.content}</div>
        </body>
        </html>
      `
      contentType = 'text/html'
      filename = `${work.title}.html`
    } else {
      return NextResponse.json(
        { message: 'Formato no soportado' },
        { status: 400 }
      )
    }

    // Crear la respuesta con el contenido
    const response = new NextResponse(content, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    })

    return response
  } catch (error) {
    console.error('Error exportando obra:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}