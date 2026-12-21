import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TopBar from './components/header/TopBar'
import Navbar from './components/header/Navbar'
import Footer from './components/footer/Footer'
import BackgroundDecorations from './components/common/BackgroundDecorations'
import AdmissionPopup from './components/common/AdmissionPopup'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import AcademicsPage from './pages/AcademicsPage'
import AdmissionsPage from './pages/AdmissionsPage'
import FacilitiesPage from './pages/FacilitiesPage'
import FacultyPage from './pages/FacultyPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen flex flex-col bg-gray-50 overflow-x-clip">
        {/* Global Animated Background Circles */}
        <BackgroundDecorations />
        <AdmissionPopup admissionsLink="/admissions" duration={5000} />

        {/* Foreground Content */}
        <div className="relative z-10 flex flex-col flex-1">
          <TopBar />
          <Navbar />

          <main className="flex-1 w-full">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/academics" element={<AcademicsPage />} />
              <Route path="/admissions" element={<AdmissionsPage />} />
              <Route path="/facilities" element={<FacilitiesPage />} />
              <Route path="/faculty" element={<FacultyPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App