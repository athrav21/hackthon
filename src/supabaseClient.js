import { createClient } from '@supabase/supabase-js'

// Replace with your Supabase project URL and anon key
const supabaseUrl = 'https://cmiygrdzukmoxhiodyav.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNtaXlncmR6dWttb3hoaW9keWF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc5MDcyMjgsImV4cCI6MjA3MzQ4MzIyOH0.BsvKKvHgJfLkXBVJtTXZXsDG9YIcFm9qoVaZxblCshE'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
