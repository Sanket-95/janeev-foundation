import { useRef, useState } from 'react'
import ReactCrop, { centerCrop, makeAspectCrop } from 'react-image-crop'
import 'react-image-crop/dist/ReactCrop.css'
import { uploadBanner } from '../data/api'

// janeevbanner.png (the banner already working on the homepage, in
// server/uploads/banners/) is exactly 2064x512px — every new upload gets
// cropped and resized to that same fixed dimension, so it's a drop-in
// match with zero homepage changes needed.
const TARGET_WIDTH = 2064
const TARGET_HEIGHT = 512
const CROP_ASPECT = TARGET_WIDTH / TARGET_HEIGHT

function centerAspectCrop(mediaWidth, mediaHeight) {
  return centerCrop(
    makeAspectCrop({ unit: '%', width: 90 }, CROP_ASPECT, mediaWidth, mediaHeight),
    mediaWidth,
    mediaHeight,
  )
}

// Draws the selected crop region onto a canvas fixed at TARGET_WIDTH x
// TARGET_HEIGHT (not the crop selection's own pixel size), so output is
// always exactly 2064x512 regardless of the source image's resolution.
function getCroppedBlob(image, crop) {
  const scaleX = image.naturalWidth / image.width
  const scaleY = image.naturalHeight / image.height
  const canvas = document.createElement('canvas')
  canvas.width = TARGET_WIDTH
  canvas.height = TARGET_HEIGHT

  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(
    image,
    crop.x * scaleX,
    crop.y * scaleY,
    crop.width * scaleX,
    crop.height * scaleY,
    0,
    0,
    TARGET_WIDTH,
    TARGET_HEIGHT,
  )

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
}

export default function BannerUploadForm({ onUploaded, onCancel }) {
  const imgRef = useRef(null)
  const [imageSrc, setImageSrc] = useState(null)
  const [crop, setCrop] = useState()
  const [completedCrop, setCompletedCrop] = useState(null)
  const [fields, setFields] = useState({ bannerName: '', publisherName: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')
    const reader = new FileReader()
    reader.addEventListener('load', () => setImageSrc(reader.result?.toString() || null))
    reader.readAsDataURL(file)
  }

  const handleImageLoad = (e) => {
    const { width, height } = e.currentTarget
    setCrop(centerAspectCrop(width, height))
  }

  const handleFieldChange = (e) => {
    setFields((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!imgRef.current || !completedCrop?.width) {
      setError('कृपया इमेज क्रॉप करा.')
      return
    }
    setStatus('sending')
    setError('')

    const blob = await getCroppedBlob(imgRef.current, completedCrop)
    const formData = new FormData()
    formData.append('image', blob, 'banner.png')
    formData.append('banner_name', fields.bannerName)
    formData.append('publisher_name', fields.publisherName)

    const result = await uploadBanner(formData)
    if (result.ok) {
      onUploaded()
    } else {
      setStatus('idle')
      setError(result.error)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-primary-100 bg-white p-5 shadow-md sm:p-6">
      <h3 className="text-base font-bold text-primary-900">नवीन बॅनर अपलोड करा</h3>

      <div>
        <label className="mb-1 block text-sm font-semibold text-primary-900">इमेज निवडा</label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="w-full text-sm"
        />
      </div>

      {imageSrc && (
        <div>
          <p className="mb-2 text-xs font-medium text-primary-900/60">
            क्रॉप बॉक्स ड्रॅग करून योग्य भाग निवडा (आउटपुट नेहमी 2064×512px — सध्याच्या होमपेज बॅनरप्रमाणेच)
          </p>
          <ReactCrop
            crop={crop}
            onChange={(_, percentCrop) => setCrop(percentCrop)}
            onComplete={(c) => setCompletedCrop(c)}
            aspect={CROP_ASPECT}
          >
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img ref={imgRef} src={imageSrc} onLoad={handleImageLoad} className="max-h-96 w-full object-contain" />
          </ReactCrop>
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-semibold text-primary-900">बॅनर नाव</label>
        <input
          required
          name="bannerName"
          value={fields.bannerName}
          onChange={handleFieldChange}
          className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
          placeholder="उदा. दिवाळी मोहीम २०२६"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold text-primary-900">प्रकाशकाचे नाव</label>
        <input
          required
          name="publisherName"
          value={fields.publisherName}
          onChange={handleFieldChange}
          className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
        />
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-primary-800 hover:to-primary-950 disabled:opacity-60"
        >
          {status === 'sending' ? 'अपलोड होत आहे...' : 'अपलोड करा'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-primary-300 px-6 py-2.5 text-sm font-semibold text-primary-800 hover:bg-primary-50"
        >
          रद्द करा
        </button>
      </div>
    </form>
  )
}
