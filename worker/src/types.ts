export interface Env {
  DB: D1Database
  IMAGES: R2Bucket
  ASSETS: Fetcher
  MAX_UPLOAD_BYTES: string
  JWT_SECRET: string
  /** Comma-separated list of additional browser origins allowed to call the API. */
  ALLOWED_ORIGINS?: string
  ENVIRONMENT?: string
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
