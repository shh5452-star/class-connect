import type { User } from '@supabase/supabase-js'

export type AppRole = 'instructor' | 'student'

export function getUserRole(user: User | null): AppRole {
  const metadataRole = user?.user_metadata?.role
  return metadataRole === 'instructor' ? 'instructor' : 'student'
}

export function isInstructor(user: User | null): boolean {
  return getUserRole(user) === 'instructor'
}
