import { createClient } from '@supabase/supabase-js'

// Replace with your actual Supabase URL and Anon Key from your project dashboard
const supabaseUrl = 'https://placeholder.supabase.co'
const supabaseAnonKey = 'placeholder'

// Only create the client if we have real credentials
const isConfigured = supabaseUrl !== 'https://placeholder.supabase.co'

export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null

export type { User } from '@supabase/supabase-js'
