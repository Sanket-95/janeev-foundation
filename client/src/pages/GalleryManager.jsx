import GalleryUploadForm from '../components/GalleryUploadForm'

export default function GalleryManager() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-extrabold text-primary-900">गॅलरी व्यवस्थापन</h1>
      <p className="mt-1 text-sm text-primary-900/70">नवीन फोटो किंवा व्हिडिओ जोडा.</p>

      <div className="mt-6">
        <GalleryUploadForm />
      </div>

      <p className="mt-4 text-xs text-primary-900/50">
        सध्या फक्त अपलोड फॉर्म तयार आहे (फ्रंटएंड) — यादी, संपादन व हटवण्याची सुविधा बॅकएंड तयार झाल्यावर जोडली जाईल.
      </p>
    </div>
  )
}
