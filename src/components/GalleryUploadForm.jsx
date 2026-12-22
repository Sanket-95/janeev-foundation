import { useRef, useState } from 'react'
import ReactCrop, { centerCrop, makeAspectCrop } from 'react-image-crop'
import 'react-image-crop/dist/ReactCrop.css'
import { getWorkAreas, uploadGalleryItem } from '../data/api'
import { extractYoutubeId } from '../utils/youtube'

// Free-form crop (no locked aspect) — unlike the banner uploader, gallery
// photos aren't displayed at one fixed ratio, so the admin picks whatever
// region makes sense per photo, or skips cropping entirely.
function getCroppedBlob(image, crop) {
  const scaleX = image.naturalWidth / image.width
  const scaleY = image.naturalHeight / image.height
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(crop.width * scaleX)
  canvas.height = Math.round(crop.height * scaleY)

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
    canvas.width,
    canvas.height,
  )

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92))
}

const initialFields = { title: '', category: '', youtubeUrl: '' }

export default function GalleryUploadForm() {
  const workAreas = getWorkAreas()
  const imgRef = useRef(null)

  const [mediaType, setMediaType] = useState('photo')
  const [file, setFile] = useState(null)
  const [imageSrc, setImageSrc] = useState(null)
  const [uploadMode, setUploadMode] = useState('original') // 'original' | 'crop'
  const [crop, setCrop] = useState()
  const [completedCrop, setCompletedCrop] = useState(null)
  const [fields, setFields] = useState(initialFields)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const resetMediaState = () => {
    setFile(null)
    setImageSrc(null)
    setUploadMode('original')
    setCrop(undefined)
    setCompletedCrop(null)
  }

  const handleMediaTypeChange = (type) => {
    setMediaType(type)
    resetMediaState()
    setError('')
    setSuccess('')
  }

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0]
    if (!selected) return
    setFile(selected)
    setError('')
    const reader = new FileReader()
    reader.addEventListener('load', () => setImageSrc(reader.result?.toString() || null))
    reader.readAsDataURL(selected)
  }

  const handleImageLoad = (e) => {
    const { width, height } = e.currentTarget
    setCrop(centerCrop(makeAspectCrop({ unit: '%', width: 90 }, width / height, width, height), width, height))
  }

  const handleFieldChange = (e) => {
    setFields((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!fields.category) {
      setError('कृपया कार्यक्षेत्र निवडा.')
      return
    }
    if (!fields.title) {
      setError('कृपया शीर्षक टाका.')
      return
    }

    const formData = new FormData()
    formData.append('media_type', mediaType)
    formData.append('title', fields.title)
    formData.append('category', fields.category)

    if (mediaType === 'photo') {
      if (!file) {
        setError('कृपया फोटो निवडा.')
        return
      }
      if (uploadMode === 'crop') {
        if (!imgRef.current || !completedCrop?.width) {
          setError('कृपया इमेज क्रॉप करा किंवा "जसे आहे तसे" पर्याय निवडा.')
          return
        }
        const blob = await getCroppedBlob(imgRef.current, completedCrop)
        formData.append('image', blob, 'gallery.jpg')
      } else {
        formData.append('image', file, file.name)
      }
    } else {
      const youtubeId = extractYoutubeId(fields.youtubeUrl)
      if (!youtubeId) {
        setError('कृपया योग्य युट्यूब लिंक टाका.')
        return
      }
      formData.append('youtube_id', youtubeId)
    }

    setStatus('sending')
    const result = await uploadGalleryItem(formData)
    if (result.ok) {
      setSuccess('अपलोड यशस्वी झाले.')
      resetMediaState()
      setFields(initialFields)
    } else {
      setError(result.error || 'अपलोड करता आले नाही.')
    }
    setStatus('idle')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-primary-100 bg-white p-5 shadow-md sm:p-6">
      <div>
        <label className="mb-2 block text-sm font-semibold text-primary-900">प्रकार निवडा</label>
        <div className="inline-flex rounded-full bg-primary-50 p-1">
          <button
            type="button"
            onClick={() => handleMediaTypeChange('photo')}
            className={`rounded-full px-5 py-1.5 text-sm font-semibold transition-colors ${
              mediaType === 'photo' ? 'bg-primary-700 text-white' : 'text-primary-800 hover:bg-primary-100'
            }`}
          >
            फोटो
          </button>
          <button
            type="button"
            onClick={() => handleMediaTypeChange('video')}
            className={`rounded-full px-5 py-1.5 text-sm font-semibold transition-colors ${
              mediaType === 'video' ? 'bg-primary-700 text-white' : 'text-primary-800 hover:bg-primary-100'
            }`}
          >
            व्हिडिओ
          </button>
        </div>
      </div>

      {mediaType === 'photo' ? (
        <>
          <div>
            <label className="mb-1 block text-sm font-semibold text-primary-900">फोटो निवडा</label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="w-full text-sm"
            />
          </div>

          {file && (
            <div>
              <label className="mb-2 block text-sm font-semibold text-primary-900">अपलोड पद्धत</label>
              <div className="flex flex-wrap gap-5 text-sm text-primary-900">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="uploadMode"
                    checked={uploadMode === 'original'}
                    onChange={() => setUploadMode('original')}
                  />
                  जसे आहे तसे अपलोड करा
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="uploadMode"
                    checked={uploadMode === 'crop'}
                    onChange={() => setUploadMode('crop')}
                  />
                  क्रॉप करा
                </label>
              </div>
            </div>
          )}

          {file && imageSrc && uploadMode === 'original' && (
            <img src={imageSrc} alt="पूर्वावलोकन" className="max-h-72 w-full rounded-lg border border-primary-100 object-contain" />
          )}

          {file && imageSrc && uploadMode === 'crop' && (
            <div>
              <p className="mb-2 text-xs font-medium text-primary-900/60">
                क्रॉप बॉक्स ड्रॅग करून योग्य भाग निवडा (गुणोत्तर मुक्त आहे)
              </p>
              <ReactCrop
                crop={crop}
                onChange={(_, percentCrop) => setCrop(percentCrop)}
                onComplete={(c) => setCompletedCrop(c)}
              >
                {/* eslint-disable-next-line jsx-a11y/alt-text */}
                <img ref={imgRef} src={imageSrc} onLoad={handleImageLoad} className="max-h-96 w-full object-contain" />
              </ReactCrop>
            </div>
          )}
        </>
      ) : (
        <div>
          <label className="mb-1 block text-sm font-semibold text-primary-900">युट्यूब लिंक</label>
          <input
            name="youtubeUrl"
            value={fields.youtubeUrl}
            onChange={handleFieldChange}
            className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
            placeholder="https://www.youtube.com/watch?v=..."
          />
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-semibold text-primary-900">कार्यक्षेत्र निवडा</label>
        <select
          name="category"
          value={fields.category}
          onChange={handleFieldChange}
          className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
        >
          <option value="">निवडा</option>
          {workAreas.map((area) => (
            <option key={area.slug} value={area.slug}>
              {area.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold text-primary-900">शीर्षक</label>
        <input
          name="title"
          value={fields.title}
          onChange={handleFieldChange}
          className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
          placeholder="उदा. वृक्षारोपण उपक्रम"
        />
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
      {success && <p className="rounded-lg bg-primary-50 px-3 py-2 text-sm font-medium text-primary-700">{success}</p>}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-primary-800 hover:to-primary-950 disabled:opacity-60"
      >
        {status === 'sending' ? 'अपलोड होत आहे...' : 'अपलोड करा'}
      </button>
    </form>
  )
}
