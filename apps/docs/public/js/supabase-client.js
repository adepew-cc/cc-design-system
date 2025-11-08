import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

// Supabase configuration
// In production, these should come from environment variables
const supabaseUrl = 'https://onhughhyuyikuiewwyet.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9uaHVnaGh5dXlpa3VpZXd3eWV0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1NjA4OTEsImV4cCI6MjA3ODEzNjg5MX0.6dZbJ-9x0biNW6ioxRkyfFBMrxXlRIBKpxcT1EYY8P4'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
