export interface AuthUser {
  id: string
  email: string
  role: 'admin' | 'user'
}

export interface Product {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  category: string | null
  stock: number
  active: number
  created_at: string
}

export interface OrderItem {
  id: string
  product_id: string
  product_name: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string | null
  address: string
  total: number
  status: string
  created_at: string
  items?: OrderItem[]
}

export interface StoreImage {
  id: string
  filename: string
  mime_type: string
  size_bytes: number
  uploaded_by: string
  created_at: string
}

export interface StoreUser {
  id: string
  email: string
  role: 'admin' | 'user'
  active: number
  created_at: string
  updated_at: string
}

export interface AdminSummary {
  counts: {
    products: number
    activeProducts: number
    orders: number
    pendingOrders: number
    users: number
    images: number
  }
  recentOrders: Pick<Order, 'id' | 'customer_name' | 'total' | 'status' | 'created_at'>[]
}

export interface AuditEntry {
  id: string
  action: string
  target: string | null
  created_at: string
  actor_email: string | null
}
