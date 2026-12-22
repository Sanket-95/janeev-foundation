import AwardUploadForm from '../components/AwardUploadForm'

export default function AwardsManager() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-extrabold text-primary-900">पुरस्कार व्यवस्थापन</h1>
      <p className="mt-1 text-sm text-primary-900/70">नवीन पुरस्कार जोडा.</p>

      <div className="mt-6">
        <AwardUploadForm />
      </div>

      <p className="mt-4 text-xs text-primary-900/50">
        सध्या फक्त अपलोड फॉर्म तयार आहे (फ्रंटएंड) — यादी, संपादन व हटवण्याची सुविधा बॅकएंड तयार झाल्यावर जोडली जाईल.
      </p>
    </div>
  )
}
