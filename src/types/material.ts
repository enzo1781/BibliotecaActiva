export interface Material {
  id: number
  title: string
  author: string
  category: string
  availableCopies: number
}
export interface MaterialDetail extends Material {
  description: string
}
export interface MaterialDetailResponse extends Material {
  description?: string
  decription?: string
}
export interface MaterialPage {
  content: Material[]
  totalPages: number
}
