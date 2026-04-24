import { createClient } from '@supabase/supabase-js'

// Real Supabase configuration
const supabaseUrl = 'https://tiwshnvatbmbfqyzjvfd.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRpd3NobnZhdGJtYmZxeXpqdmZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5OTEwMDksImV4cCI6MjA5MjU2NzAwOX0.atUgdSfSewtxukPsI8_CE6Apy4be73YpVx7nPYJvm4U'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type { User } from '@supabase/supabase-js'
