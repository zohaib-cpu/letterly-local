import * as yup from 'yup'
import { NOTE_SCHEMA } from './schemas'

export type NoteFormData = yup.InferType<typeof NOTE_SCHEMA>

type Note = {
  id: number
  title: string
  createdAt: string
  note: string
  author: {
    fullUserName: string
  }
}

export type NoteListProps = {
  notes: Note[]
}

export type NoteProps = Note
