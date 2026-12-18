import { supabase } from '../supabaseClient.js'

export async function getProducts() {
    if (!supabase) return { data: null, error: new Error('Supabase is not configured.') }
    return supabase.from('products').select('*').order('name')
}

export async function getProductById(id) {
    if (!supabase) return { data: null, error: new Error('Supabase is not configured.') }
    return supabase.from('products').select('*').eq('id', id).single()
}