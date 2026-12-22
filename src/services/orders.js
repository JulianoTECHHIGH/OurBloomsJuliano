import { supabase } from '../supabaseClient.js'

export async function createOrder(customer, items) {
    if (!supabase) return { data: null, error: new Error('Supabase is not configured.') }

    const { data: orderId, error } = await supabase.rpc('create_order', {
        p_customer_name: customer.name,
        p_email: customer.email,
        p_phone: customer.phone,
        p_address: customer.address,
        p_items: items.map((item) => ({ product_id: item.id, quantity: Number(item.quantity) })),
    })

    return { data: orderId ? { id: orderId } : null, error }
}

export async function getOrderById(id) {
    if (!supabase) return { data: null, error: new Error('Supabase is not configured.') }
    return supabase
        .from('orders')
        .select('*, order_items(*, products(name, image_url))')
        .eq('id', id)
        .single()
}

export async function getOrdersByUserId(userId) {
    if (!supabase) return { data: null, error: new Error('Supabase is not configured.') }
    return supabase
        .from('orders')
        .select('*, order_items(*, products(name, image_url))')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
}