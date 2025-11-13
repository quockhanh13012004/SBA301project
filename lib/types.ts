// User roles
export type UserRole = "admin" | "librarian" | "reader"

// User interface
export interface User {
  id: string
  email: string
  password: string
  fullName: string
  role: UserRole
  phone?: string
  address?: string
  createdAt: Date
  updatedAt: Date
}

// Book category
export interface Category {
  id: string
  name: string
  description?: string
  createdAt: Date
}

// Book interface
export interface Book {
  id: string
  title: string
  author: string
  isbn: string
  categoryId: string
  category?: Category
  publisher?: string
  publicationYear?: number
  totalCopies: number
  availableCopies: number
  description?: string
  coverImage?: string
  createdAt: Date
  updatedAt: Date
}

// Reader Card
export interface ReaderCard {
  id: string
  userId: string
  user?: User
  cardNumber: string
  issueDate: Date
  expiryDate: Date
  status: "active" | "inactive" | "suspended"
  createdAt: Date
}

// Loan Record
export interface LoanRecord {
  id: string
  cardId: string
  readerCard?: ReaderCard
  loanDate: Date
  dueDate: Date
  returnDate?: Date
  status: "active" | "returned" | "overdue"
  items: LoanItem[]
  createdBy: string
  createdAt: Date
}

// Loan Item
export interface LoanItem {
  id: string
  loanId: string
  bookId: string
  book?: Book
  quantity: number
  returnedQuantity?: number
  status: "active" | "returned"
}

// API Response
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
