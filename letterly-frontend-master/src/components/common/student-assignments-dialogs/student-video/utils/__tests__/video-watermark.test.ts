/**
 * Tests for VideoWatermark utility
 */

import { VideoWatermark, DEFAULT_WATERMARK_CONFIG } from '../video-watermark'

describe('VideoWatermark', () => {
  let watermark: VideoWatermark

  beforeEach(() => {
    watermark = new VideoWatermark()
  })

  afterEach(() => {
    watermark.destroy()
  })

  test('should initialize with default configuration', () => {
    const config = watermark.getConfig()
    expect(config).toEqual(DEFAULT_WATERMARK_CONFIG)
  })

  test('should update configuration', () => {
    const newConfig = {
      text: 'Test Watermark',
      fontSize: 20,
      position: 'top-left' as const
    }

    watermark.updateConfig(newConfig)
    const config = watermark.getConfig()

    expect(config.text).toBe('Test Watermark')
    expect(config.fontSize).toBe(20)
    expect(config.position).toBe('top-left')
  })

  test('should initialize with correct dimensions', () => {
    watermark.initialize(1920, 1080)
    expect(watermark['canvas'].width).toBe(1920)
    expect(watermark['canvas'].height).toBe(1080)
  })

  test('should calculate position correctly for bottom-right', () => {
    watermark.initialize(1280, 720)
    const position = watermark['calculatePosition'](100, 20, 8)

    // For bottom-right: x = canvasWidth - totalWidth + padding, y = canvasHeight - totalHeight + padding
    expect(position.x).toBe(1280 - 100 - 16 + 8) // canvasWidth - textWidth - (padding*2) + padding
    expect(position.y).toBe(720 - 20 - 16 + 8) // canvasHeight - textHeight - (padding*2) + padding
  })

  test('should calculate position correctly for top-left', () => {
    watermark.initialize(1280, 720)
    watermark.updateConfig({ position: 'top-left' })
    const position = watermark['calculatePosition'](100, 20, 8)

    // For top-left: x = padding, y = padding
    expect(position.x).toBe(8)
    expect(position.y).toBe(8)
  })

  test('should handle stop watermarking gracefully', () => {
    watermark.initialize(1280, 720)
    expect(() => watermark.stopWatermarking()).not.toThrow()
  })

  test('should handle destroy gracefully', () => {
    watermark.initialize(1280, 720)
    expect(() => watermark.destroy()).not.toThrow()
  })
})
