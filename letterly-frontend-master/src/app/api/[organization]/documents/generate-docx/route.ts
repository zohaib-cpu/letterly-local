import { DocxGenerator } from '@/lib/docx/docx-generator'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { content } = await req.json()

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 })
    }

    const docxGenerator = new DocxGenerator()
    const buffer = await docxGenerator.generateDocument(content)

    return new NextResponse(buffer, {
      headers: {
        'Content-Disposition': 'attachment; filename="document.docx"',
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      }
    })
  } catch (error) {
    console.error('Error generating DOCX:', error)

    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'

    return NextResponse.json(
      {
        error: 'Error generating DOCX',
        details: errorMessage
      },
      { status: 500 }
    )
  }
}
