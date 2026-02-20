export interface BookmarkItem {
  id: string
  name: string
  type: 'folder' | 'class'
  items?: BookmarkItem[]
}

export const bookmarksData: BookmarkItem[] = [
  {
    id: '1',
    name: 'English 101',
    type: 'folder',
    items: [
      {
        id: '1-1',
        name: 'Lets start reading',
        type: 'folder',
        items: [
          { id: '1-1-1', name: 'Chapter 1: Introduction', type: 'class' },
          { id: '1-1-2', name: 'Empty folder', type: 'folder' },
          { id: '1-1-3', name: 'Chapter 2: Basic Grammar', type: 'class' }
        ]
      },
      { id: '1-2', name: 'Read pages 10-12', type: 'class' },
      { id: '1-3', name: 'Vocabulary List', type: 'class' }
    ]
  },
  {
    id: '2',
    name: 'Science and Technology',
    type: 'folder',
    items: [
      {
        id: '2-1',
        name: 'Physics Fundamentals',
        type: 'folder',
        items: [
          { id: '2-1-1', name: "Newton's Laws", type: 'class' },
          { id: '2-1-2', name: 'Thermodynamics', type: 'class' }
        ]
      },
      { id: '2-2', name: 'Chemistry Basics', type: 'class' },
      { id: '2-3', name: 'Introduction to Programming', type: 'class' }
    ]
  },
  {
    id: '3',
    name: 'Design Systems',
    type: 'folder',
    items: [
      { id: '3-1', name: 'UI Principles', type: 'class' },
      { id: '3-2', name: 'Color Theory', type: 'class' },
      { id: '3-3', name: 'Typography Fundamentals', type: 'class' }
    ]
  },
  { id: '4', name: 'Mastering Figma', type: 'class' },
  { id: '5', name: 'iOS Design Foundations', type: 'class' },
  { id: '6', name: 'Computer Engineering Basics', type: 'class' },
  {
    id: '7',
    name: 'Advanced Mathematics',
    type: 'folder',
    items: [
      {
        id: '7-1',
        name: 'Calculus',
        type: 'folder',
        items: [
          { id: '7-1-1', name: 'Limits and Continuity', type: 'class' },
          { id: '7-1-2', name: 'Derivatives', type: 'class' },
          { id: '7-1-3', name: 'Integrals', type: 'class' }
        ]
      },
      {
        id: '7-2',
        name: 'Linear Algebra',
        type: 'folder',
        items: [
          { id: '7-2-1', name: 'Vectors and Spaces', type: 'class' },
          { id: '7-2-2', name: 'Matrix Transformations', type: 'class' }
        ]
      },
      { id: '7-3', name: 'Probability Theory', type: 'class' }
    ]
  },
  {
    id: '8',
    name: 'Foreign Languages',
    type: 'folder',
    items: [
      {
        id: '8-1',
        name: 'Spanish',
        type: 'folder',
        items: [
          { id: '8-1-1', name: 'Beginner Spanish', type: 'class' },
          { id: '8-1-2', name: 'Intermediate Spanish', type: 'class' }
        ]
      },
      {
        id: '8-2',
        name: 'French',
        type: 'folder',
        items: [
          { id: '8-2-1', name: 'French Pronunciation', type: 'class' },
          { id: '8-2-2', name: 'French Grammar', type: 'class' }
        ]
      },
      { id: '8-3', name: 'German Basics', type: 'class' }
    ]
  }
]
