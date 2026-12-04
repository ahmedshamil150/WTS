export interface Env {
  DB: D1Database
  IMAGES: R2Bucket
  ASSETS: Fetcher
  MAX_UPLOAD_BYTES: string
  JWT_SECRET: string
  /** Comma-separated list of additional browser origins allowed to call the API. */
  ALLOWED_ORIGINS?: string
  ENVIRONMENT?: string
  /** Resend API key used for repair-job notifications. Optional. */
  RESEND_API_KEY?: string
  /** Verified sender address, e.g. "WTS <no-reply@wellnesstechsolutions.pk>". */
  EMAIL_FROM?: string
  /** Inbox that receives new repair-job alerts. */
  ADMIN_NOTIFICATION_EMAIL?: string
  /** Public storefront URL used in notification emails. */
  STORE_URL?: string
  /** Company WhatsApp number in international format, digits only. */
  WHATSAPP_NUMBER?: string
}

export interface AuthUser {
  id: string
  email: string
  role: 'admin' | 'user'
}

export interface UserRow {
  id: string
  email: string
  password_hash: string
  role: 'admin' | 'user'
  active: number
  created_at: string
  updated_at: string
}

export interface ImageRow {
  id: string
  r2_key: string
  filename: string
  mime_type: string
  size_bytes: number
  uploaded_by: string
  created_at: string
}

export interface ProductRow {
  id: string
  name: string
  description: string | null
  price: number
  price_on_request: number
  specs: string | null
  image_url: string | null
  category: string | null
  stock: number
  active: number
  created_at: string
}

export interface ProductEnquiryRow {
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

export interface RepairJobRow {
  id: string
  customer_name: string
  customer_phone: string
  customer_email: string | null
  equipment_type: string
  brand_model: string | null
  issue: string
  location: string | null
  preferred_contact: string
  status: string
  admin_notes: string | null
  admin_notified_at: string | null
  customer_notified_at: string | null
  notification_status: string | null
  created_at: string
  updated_at: string
}
