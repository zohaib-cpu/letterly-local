/**
 * Video Watermark Utility
 * Provides functionality to add watermarks to video streams using Canvas API
 */

export interface WatermarkConfig {
  text: string
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  fontSize: number
  fontFamily: string
  textColor: string
  backgroundColor: string
  padding: number
  opacity: number
}

export const DEFAULT_WATERMARK_CONFIG: WatermarkConfig = {
  text: 'Letterly Video Assignment',
  position: 'bottom-right',
  fontSize: 25,
  fontFamily: 'Arial, sans-serif',
  textColor: '#ffffff',
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  padding: 8,
  opacity: 0.9
}

export class VideoWatermark {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private config: WatermarkConfig
  private isRecording: boolean = false
  private animationId: number | null = null

  constructor(config: Partial<WatermarkConfig> = {}) {
    this.config = { ...DEFAULT_WATERMARK_CONFIG, ...config }
    this.canvas = document.createElement('canvas')
    this.ctx = this.canvas.getContext('2d')!
  }

  /**
   * Initialize the watermark with video dimensions
   */
  initialize(width: number, height: number): void {
    this.canvas.width = width
    this.canvas.height = height
  }

  /**
   * Start watermarking the video stream
   */
  startWatermarking(videoElement: HTMLVideoElement): MediaStream {
    this.isRecording = true

    // Create canvas stream
    const canvasStream = this.canvas.captureStream(30) // 30fps

    // Start drawing watermark on canvas
    this.drawWatermarkLoop(videoElement)

    return canvasStream
  }

  /**
   * Stop watermarking
   */
  stopWatermarking(): void {
    this.isRecording = false
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
      this.animationId = null
    }
  }

  /**
   * Main drawing loop that overlays watermark on video
   */
  private drawWatermarkLoop(videoElement: HTMLVideoElement): void {
    if (!this.isRecording) return

    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    // Draw video frame
    this.ctx.drawImage(videoElement, 0, 0, this.canvas.width, this.canvas.height)

    // Draw watermark
    this.drawWatermark()

    // Continue loop
    this.animationId = requestAnimationFrame(() => this.drawWatermarkLoop(videoElement))
  }

  /**
   * Draw the watermark text on canvas
   */
  private drawWatermark(): void {
    const {
      text,
      fontSize,
      fontFamily,
      textColor,
      backgroundColor,
      padding,
      opacity,
      position: _position
    } = this.config

    // Set font
    this.ctx.font = `${fontSize}px ${fontFamily}`
    this.ctx.textAlign = 'left'
    this.ctx.textBaseline = 'top'

    // Measure text
    const textMetrics = this.ctx.measureText(text)
    const textWidth = textMetrics.width
    const textHeight = fontSize

    // Calculate position
    const { x, y } = this.calculatePosition(textWidth, textHeight, padding)

    // Draw background rectangle
    this.ctx.save()
    this.ctx.globalAlpha = opacity
    this.ctx.fillStyle = backgroundColor
    this.ctx.fillRect(x - padding, y - padding, textWidth + padding * 2, textHeight + padding * 2)

    // Draw text
    this.ctx.fillStyle = textColor
    this.ctx.fillText(text, x, y)
    this.ctx.restore()
  }

  /**
   * Calculate watermark position based on configuration
   */
  private calculatePosition(
    textWidth: number,
    textHeight: number,
    padding: number
  ): { x: number; y: number } {
    const { position: _position } = this.config
    const canvasWidth = this.canvas.width
    const canvasHeight = this.canvas.height

    const totalWidth = textWidth + padding * 2
    const totalHeight = textHeight + padding * 2

    switch (_position) {
      case 'top-left':
        return { x: padding, y: padding }

      case 'top-right':
        return { x: canvasWidth - totalWidth + padding, y: padding }

      case 'bottom-left':
        return { x: padding, y: canvasHeight - totalHeight + padding }

      case 'bottom-right':
        return { x: canvasWidth - totalWidth + padding, y: canvasHeight - totalHeight + padding }

      default:
        return { x: canvasWidth - totalWidth + padding, y: canvasHeight - totalHeight + padding }
    }
  }

  /**
   * Update watermark configuration
   */
  updateConfig(newConfig: Partial<WatermarkConfig>): void {
    this.config = { ...this.config, ...newConfig }
  }

  /**
   * Get current configuration
   */
  getConfig(): WatermarkConfig {
    return { ...this.config }
  }

  /**
   * Cleanup resources
   */
  destroy(): void {
    this.stopWatermarking()
    this.canvas.remove()
  }
}
