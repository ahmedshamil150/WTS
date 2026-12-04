export interface AuthUser {
  id: string
  email: string
  role: 'admin' | 'user'
}

export interface Product {
  id: string
  name: string
  description: string | null
  price: number | null
  price_on_request: boolean
  specs: string | null
  image_url: string | null
  images: string[]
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
  price_on_request?: 0 | 1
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
  /** Present on list responses when any item in the order is priced on request. */
  price_on_request?: 0 | 1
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

export interface ProductEnquiry {
  id: string
  product_id: string
  product_name: string
  name: string
  phone: string
  message: string | null
  contact_count: number
  created_at: string
  updated_at: string
}

export type RepairStatus = 'new' | 'in_progress' | 'awaiting_parts' | 'completed' | 'cancelled'

export interface RepairJob {
  id: string
  customer_name: string
  customer_phone: string
  customer_email: string | null
  equipment_type: string
  brand_model: string | null
  issue: string
  location: string | null
  preferred_contact: string
  status: RepairStatus
  admin_notes: string | null
  admin_notified_at: string | null
  customer_notified_at: string | null
  notification_status: string | null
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
    repairJobs: number
    newRepairJobs: number
    enquiries: number
  }
  recentOrders: Pick<Order, 'id' | 'customer_name' | 'total' | 'status' | 'created_at' | 'price_on_request'>[]
  recentRepairs: Pick<RepairJob, 'id' | 'customer_name' | 'equipment_type' | 'status' | 'created_at'>[]
}

export interface AuditEntry {
  id: string
  action: string
  target: string | null
  created_at: string
  actor_email: string | null
}
