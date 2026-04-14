import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://jkcszvneufmcmjzqwndl.supabase.co'
const supabaseKey = 'sb_publishable_AC6IRJInzeezZFrshGX3hQ_zI1ltuJT'
export const supabase = createClient(supabaseUrl, supabaseKey)