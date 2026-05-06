export type UserRole = 'instructor' | 'student'

export type Class = {
  id: string
  instructor_id: string
  name: string
  institution: string
  invite_code: string
  start_date: string | null
  end_date: string | null
  created_at: string
}

export type ClassWithStats = Class & {
  enrollment_count: number
  unanswered_qna_count: number
}

export type Enrollment = {
  id: string
  class_id: string
  user_id: string
  status: 'active' | 'inactive'
  enrolled_at: string
}

export type EnrollmentWithEmail = Enrollment & {
  email: string
}

export type Post = {
  id: string
  class_id: string
  author_id: string
  type: 'notice' | 'qna'
  title: string
  content: string
  link_url: string | null
  parent_id: string | null
  created_at: string
  updated_at: string
}

export type PostWithAnswer = Post & {
  answer: Post | null
}

export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string }
