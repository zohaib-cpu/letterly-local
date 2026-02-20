import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  CommentRangeStart,
  CommentRangeEnd,
  CommentReference,
  ICommentOptions
} from 'docx'
import { TextRunOptions, Block, CommentBlock } from './types'

export class DocxGenerationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'DocxGenerationError'
  }
}

export class DocxGenerator {
  private usedCommentIds = new Set<number>()
  private commentList: ICommentOptions[] = []
  private commentCounter = { count: 1 }

  private processTextRun(textRun: TextRunOptions): TextRun {
    // if (textRun.text === '') {
    //   return new TextRun({
    //     text: '',
    //     break: 1
    //   })
    // }

    return new TextRun({
      text: textRun.text,
      bold: textRun.bold || false,
      italics: textRun.italic || false,
      underline: textRun.underline ? { type: 'single' } : undefined,
      strike: textRun.strikethrough || false,
      break: textRun.break || undefined
    })
  }

  private createComment(commentId: number, commentText: string): ICommentOptions {
    if (this.usedCommentIds.has(commentId)) {
      throw new DocxGenerationError(`Duplicate comment ID: ${commentId}`)
    }
    this.usedCommentIds.add(commentId)

    if (!commentText?.trim()) {
      throw new DocxGenerationError(`Empty comment text for ID: ${commentId}`)
    }

    return {
      id: commentId,
      children: [
        new Paragraph({
          children: [new TextRun(commentText)]
        })
      ],
      author: 'Author',
      date: new Date()
    }
  }

  private processCommentedText(
    commentedText: TextRunOptions[],
    commentId: number,
    depth: number = 0
  ): any[] {
    const MAX_NESTING_DEPTH = 10
    if (depth > MAX_NESTING_DEPTH) {
      throw new DocxGenerationError(`Maximum comment nesting depth (${MAX_NESTING_DEPTH}) exceeded`)
    }

    if (!Array.isArray(commentedText)) {
      throw new DocxGenerationError('Commented text must be an array')
    }

    const children: any[] = []

    try {
      children.push(new CommentRangeStart(commentId))

      commentedText.forEach((child) => {
        if ('text' in child) {
          children.push(this.processTextRun(child))
        } else if ((child as any).type === 'comment') {
          const comment = child as CommentBlock
          const nestedCommentId = this.commentCounter.count++
          children.push(...this.processCommentedText(comment.children, nestedCommentId, depth + 1))
          this.commentList.push(this.createComment(nestedCommentId, comment.commentText))
        }
      })

      children.push(new CommentRangeEnd(commentId))
      children.push(new CommentReference(commentId))

      return children
    } catch (error) {
      if (error instanceof DocxGenerationError) throw error
      throw new DocxGenerationError(
        `Error processing commented text at depth ${depth}: ${error instanceof Error ? error.message : 'Unknown error'}`
      )
    }
  }

  private processBlock(block: Block): Paragraph {
    if (!block?.children || !Array.isArray(block.children)) {
      throw new DocxGenerationError('Invalid block structure: missing or invalid children')
    }

    const children: any[] = []

    try {
      block.children.forEach((child) => {
        if ('text' in child) {
          children.push(this.processTextRun(child))
        } else if (child.type === 'comment') {
          const commentId = this.commentCounter.count++
          children.push(...this.processCommentedText(child.children, commentId))
          this.commentList.push(this.createComment(commentId, child.commentText))
        }
      })

      const paragraphOptions: any = { children }

      switch (block.type) {
        case 'heading-one':
          paragraphOptions.heading = HeadingLevel.HEADING_1
          break
        case 'heading-two':
          paragraphOptions.heading = HeadingLevel.HEADING_2
          break
        case 'heading-three':
          paragraphOptions.heading = HeadingLevel.HEADING_3
          break
      }

      return new Paragraph(paragraphOptions)
    } catch (error) {
      if (error instanceof DocxGenerationError) throw error
      throw new DocxGenerationError(
        `Error processing block: ${error instanceof Error ? error.message : 'Unknown error'}`
      )
    }
  }

  async generateDocument(content: string | Block[]): Promise<Buffer> {
    this.commentList = []
    this.commentCounter = { count: 1 }
    this.usedCommentIds.clear()

    try {
      const parsedContent = typeof content === 'string' ? JSON.parse(content) : content

      if (!Array.isArray(parsedContent)) {
        throw new DocxGenerationError('Content must be an array of blocks')
      }

      const docElements = parsedContent
        .filter(
          (block) =>
            ['paragraph', 'heading-one', 'heading-two', 'heading-three'].includes(block.type) &&
            Array.isArray(block.children)
        )
        .map((block) => this.processBlock(block))

      const doc = new Document({
        sections: [
          {
            properties: {},
            children: docElements
          }
        ],
        comments: this.commentList.length > 0 ? { children: this.commentList } : undefined
      })

      return Packer.toBuffer(doc)
    } catch (error) {
      if (error instanceof DocxGenerationError) throw error
      throw new DocxGenerationError(
        `Error generating DOCX: ${error instanceof Error ? error.message : 'Unknown error'}`
      )
    }
  }
}
