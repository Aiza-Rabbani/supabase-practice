// Import Supabase client library (browser version)
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// ✅ Your project URL and Public API Key (from Supabase → Settings → API)
const projectUrl = 'https://ewrnxshhlggdrjrcmxku.supabase.co'
const anonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3cm54c2hobGdnZHJqcmNteGt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MTkxNjIsImV4cCI6MjA3NjI5NTE2Mn0.orNl0Z7_uN7KAONIEFS5XTJGaIDF_yjOxgjajU_-AWE'

// 🔹 Initialize a single Supabase client
const supabase = createClient(projectUrl, anonKey)

// Export so it can be used in other JS files
export default supabase
