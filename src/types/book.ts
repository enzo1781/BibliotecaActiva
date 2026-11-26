export interface Book {
  id: number
  title: string
  author: string
  category: string
  availableCopies: number
}
export interface BookPage {
  content: Book[]
  totalPages: number
}
