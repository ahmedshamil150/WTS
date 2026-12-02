import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { api, fetchImageBlobUrl } from '../api'
import { errorMessage, formatDate } from '../admin/format'
import type { StoreImage } from '../admin/types'

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function ImagesPage() {
  const [images, setImages] = useState<StoreImage[]>([])
  const [previews, setPreviews] = useState<Record<string, string>>({})
  const [failedPreviews, setFailedPreviews] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let active = true
    const urls: string[] = []
    setPreviews({})
    setFailedPreviews({})
    void Promise.all(images.map(async (image) => {
      try {
        const url = await fetchImageBlobUrl(image.id)
        if (active) {
          urls.push(url)
          return { id: image.id, url }
        }
        URL.revokeObjectURL(url)
      } catch (reason) {
        return { id: image.id, error: errorMessage(reason) }
      }
      return null
    })).then((results) => {
      if (active) {
        const successful = results.filter((entry): entry is { id: string; url: string } => entry !== null && 'url' in entry)
        const failed = results.filter((entry): entry is { id: string; error: string } => entry !== null && 'error' in entry)
        setPreviews(Object.fromEntries(successful.map(({ id, url }) => [id, url])))
        setFailedPreviews(Object.fromEntries(failed.map(({ id }) => [id, true])))
      }
    })
    return () => {
      active = false
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [images])

  useEffect(() => {
    let active = true
    api<StoreImage[]>('/images?limit=100')
      .then((rows) => { if (active) setImages(rows) })
      .catch((reason: unknown) => { if (active) setError(errorMessage(reason)) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [refreshKey])

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    setError('')
    setUploading(true)
    try {
      const body = new FormData()
      body.append('file', file)
      await api('/images', { method: 'POST', body })
      setRefreshKey((key) => key + 1)
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setUploading(false)
      event.target.value = ''
    }
  }

  const remove = async (image: StoreImage) => {
    if (!window.confirm(`Delete "${image.filename}" from the image library?`)) return
    setError('')
    try {
      await api(`/images/${encodeURIComponent(image.id)}`, { method: 'DELETE' })
      setRefreshKey((key) => key + 1)
    } catch (reason) {
      setError(errorMessage(reason))
    }
  }

  return (
    <section>
      <div className="admin-page-heading">
        <div><p className="admin-kicker">MEDIA</p><h1>Image library</h1><p>Images are stored securely in your Cloudflare R2 bucket.</p></div>
        <div>
          <input ref={inputRef} className="admin-visually-hidden" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={upload} />
          <button className="admin-primary-button" type="button" disabled={uploading} onClick={() => inputRef.current?.click()}>
            {uploading ? 'Uploading...' : 'Upload image'} <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
      {loading ? <div className="admin-panel admin-empty">Loading image library...</div> : images.length === 0 ? (
        <div className="admin-panel admin-empty admin-empty-large">Your image library is empty. Upload a product image to get started.</div>
      ) : (
        <div className="admin-image-grid">
          {images.map((image) => (
            <article className="admin-image-card" key={image.id}>
              <div className="admin-image-preview">
                {previews[image.id] ? <img src={previews[image.id]} alt={image.filename} /> : <span>{failedPreviews[image.id] ? 'Preview unavailable' : 'Loading preview...'}</span>}
              </div>
              <div className="admin-image-info">
                <strong title={image.filename}>{image.filename}</strong>
                <span>{formatBytes(image.size_bytes)} · {image.mime_type.split('/')[1]?.toUpperCase()}</span>
                <span>Added {formatDate(image.created_at)}</span>
              </div>
              <button className="admin-inline-button danger" type="button" onClick={() => void remove(image)}>Delete image</button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
