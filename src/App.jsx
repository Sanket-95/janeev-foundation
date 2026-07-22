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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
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
