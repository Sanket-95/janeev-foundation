import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import OurWork from './pages/OurWork'
import WorkAreaDetail from './pages/WorkAreaDetail'
import Gallery from './pages/Gallery'
import MediaCoverage from './pages/MediaCoverage'
import Awards from './pages/Awards'
import CSRPartnership from './pages/CSRPartnership'
import Volunteer from './pages/Volunteer'
import Donate from './pages/Donate'
import NewsEvents from './pages/NewsEvents'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import AdminLayout from './components/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'
import BannerManager from './pages/BannerManager'
import GalleryManager from './pages/GalleryManager'
import AwardsManager from './pages/AwardsManager'
import RequireAdminAuth from './components/RequireAdminAuth'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Standalone, no site navbar/footer — unrelated to the public site */}
        <Route path="/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <RequireAdminAuth>
              <AdminLayout />
            </RequireAdminAuth>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="banners" element={<BannerManager />} />
          <Route path="gallery" element={<GalleryManager />} />
          <Route path="awards" element={<AwardsManager />} />
        </Route>

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="our-work" element={<OurWork />} />
          <Route path="our-work/:slug" element={<WorkAreaDetail />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="media-coverage" element={<MediaCoverage />} />
          <Route path="awards" element={<Awards />} />
          <Route path="csr-partnership" element={<CSRPartnership />} />
          <Route path="volunteer" element={<Volunteer />} />
          <Route path="donate" element={<Donate />} />
          <Route path="news-events" element={<NewsEvents />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
