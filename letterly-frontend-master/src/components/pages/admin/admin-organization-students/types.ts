export interface StudentData {
  id: string
  firstName: string
  lastName: string
  age: number
  coach: string
  classes: {
    active: number
    enrolled: number
  }
  houseHoldname: string
  createdDate: string
  status: 'Active' | 'Not active'
  flagged: boolean
}

export interface StudentActions {
  showProfile: () => void
  assignCoach: () => void
  showNotes: () => void
}
