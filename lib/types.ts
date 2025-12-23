// User types
export type UserRole = "student" | "tutor" | "parent" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  bio?: string
  phone?: string
  createdAt: Date
  // Student specific
  parentId?: string
  grade?: string
  // Tutor specific
  expertise?: string[]
  hourlyRate?: number
  rating?: number
  totalReviews?: number
  verified?: boolean
}

// Class types
export type ClassStatus = "draft" | "published" | "cancelled"
export type ClassFormat = "online" | "in-person" | "hybrid"
export type ClassLevel = "beginner" | "intermediate" | "advanced"

export interface Class {
  id: string
  tutorId: string
  title: string
  description: string
  subject: string
  level: ClassLevel
  format: ClassFormat
  price: number
  duration: number // in minutes
  maxStudents: number
  currentEnrollment: number
  status: ClassStatus
  coverImage?: string
  schedule: ClassSchedule[]
  createdAt: Date
  updatedAt: Date
}

export interface ClassSchedule {
  id: string
  classId: string
  startTime: Date
  endTime: Date
  location?: string // for in-person or meeting link for online
  isRecurring: boolean
  recurrencePattern?: string
}

// Booking types
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled"

export interface Booking {
  id: string
  classId: string
  studentId: string
  scheduleId: string
  status: BookingStatus
  price: number
  paymentStatus: "pending" | "paid" | "refunded"
  paymentId?: string
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// Review types
export interface Review {
  id: string
  classId: string
  studentId: string
  tutorId: string
  rating: number // 1-5
  comment: string
  createdAt: Date
}

// Message types
export interface Message {
  id: string
  conversationId: string
  senderId: string
  content: string
  read: boolean
  createdAt: Date
}

export interface Conversation {
  id: string
  participants: string[] // user IDs
  lastMessage?: Message
  updatedAt: Date
}

// Analytics types
export interface Analytics {
  totalRevenue: number
  totalBookings: number
  totalStudents: number
  totalClasses: number
  revenueByMonth: { month: string; revenue: number }[]
  popularSubjects: { subject: string; count: number }[]
  topTutors: { tutorId: string; revenue: number }[]
}

// Book types for digital library
export interface Book {
  id: string
  title: string
  author: string
  subject: string
  level: ClassLevel
  description: string
  coverImage?: string
  googleDocLink: string
  fileSize?: string
  pages?: number
  publishedDate?: Date
  addedAt: Date
}

// Novel types for fiction stories section
export type NovelGenre =
  | "Fiction"
  | "Mystery"
  | "Romance"
  | "Science Fiction"
  | "Fantasy"
  | "Thriller"
  | "Historical Fiction"
  | "Adventure"
  | "Young Adult"
  | "Classic Literature"

export interface Novel {
  id: string
  title: string
  author: string
  genre: NovelGenre
  description: string
  coverImage?: string
  googleDocLink: string
  fileSize?: string
  pages?: number
  publishedDate?: Date
  addedAt: Date
  language?: string
  rating?: number
}
