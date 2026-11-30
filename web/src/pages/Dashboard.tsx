import { useEffect, useState } from 'react'
import { api, fetchImageBlobUrl } from '../api'

export default function Dashboard({ user }: { user: any }) {
  const [images, setImages] = useState<any[]>([])
  const [urls, setUrls] = useState<Record<string, string>>({})

  const load = async () => {
    const data: any[] = await api('/images')
    setImages(data)
    const newUrls: Record<string, string> = {}
    for (const img of data) {
      try { newUrls[img.id] = await fetchImageBlobUrl(img.id) } catch {}
    }
    setUrls(newUrls)
  }

  useEffect(() => { load() }, [])

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const fd = new FormData()
    fd.append('file', file)
    await api('/images', { method: 'POST', body: fd })
    load()
  }

  const del = async (id: string) => {
    await api(`/images/${id}`, { method: 'DELETE' })
    load()
  }

  return (
    <div>
      <h2>Images</h2>
      {user.role === 'admin' && <input type="file" onChange={upload} />}
      <div className="grid" style={{ marginTop: 16 }}>
        {images.map((img) => (
          <div className="card" key={img.id}>
            {urls[img.id] && <img className="thumb" src={urls[img.id]} alt={img.filename} />}
            <div style={{ marginTop: 8, fontSize: 12 }}>{img.filename}</div>
            {user.role === 'admin' && <button onClick={() => del(img.id)} style={{ marginTop: 8 }}>Delete</button>}
          </div>
        ))}
      </div>
    </div>
  )
}
