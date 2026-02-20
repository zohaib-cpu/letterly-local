// Alias for TextEditor with more descriptive name for admin/educational contexts
// This provides better semantic naming without requiring system-wide changes
export { default as EducationalRichTextEditor } from './text-editor'

// Re-export relevant types for convenience
export type { EditorMode, CustomEditorOptions, EditorConfig } from './types'
