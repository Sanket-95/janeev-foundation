// Placeholder video entries — the foundation hasn't shared real YouTube
// links yet, so `youtubeId` is a deliberately fake placeholder (shows
// YouTube's own "video unavailable" state) rather than guessing at a
// real video ID. Swap these for actual IDs once available; nothing else
// in the UI needs to change — same shape as galleryItems, same category
// taxonomy, ready to move to the database later like the other data
// modules in this folder.
export const galleryVideos = [
  { youtubeId: 'REPLACE_WITH_YOUTUBE_ID', label: 'वृक्षारोपण उपक्रम', category: 'पर्यावरण' },
  { youtubeId: 'REPLACE_WITH_YOUTUBE_ID', label: 'रक्तदान शिबिर', category: 'रक्तदान' },
  { youtubeId: 'REPLACE_WITH_YOUTUBE_ID', label: 'पूरग्रस्त भागात मदतकार्य', category: 'आपत्ती व्यवस्थापन' },
  { youtubeId: 'REPLACE_WITH_YOUTUBE_ID', label: 'डिजिटल शिक्षण केंद्र', category: 'कौशल्य विकास' },
  { youtubeId: 'REPLACE_WITH_YOUTUBE_ID', label: 'शालेय साहित्य वाटप', category: 'शिक्षण' },
  { youtubeId: 'REPLACE_WITH_YOUTUBE_ID', label: 'ग्रामसभा व जनजागृती', category: 'ग्रामीण विकास' },
  { youtubeId: 'REPLACE_WITH_YOUTUBE_ID', label: 'सांस्कृतिक कार्यक्रम', category: 'सामाजिक उपक्रम' },
]
