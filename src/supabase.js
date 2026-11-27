import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://pnghbrrazaxnwronbymy.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBuZ2hicnJhemF4bndyb25ieW15Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MzIxMzgsImV4cCI6MjA5NjUwODEzOH0.92N1mtBi33I4hvQU8XJPY-O2QGAjDViLGXRafk47oRQ'

export const supabase = createClient(supabaseUrl, supabaseKey)