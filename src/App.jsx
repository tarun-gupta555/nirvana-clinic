import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import AOS from 'aos'
import 'aos/dist/aos.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTopButton from './components/ScrollToTopButton'
import ScrollManager from './components/ScrollManager'
import Loader from './components/Loader'
import PageTransition from './components/PageTransition'

import Home from './pages/Home'
import Hiring from './pages/Hiring'
import ApplyForm from './pages/ApplyForm'
import ServiceDetail from './pages/ServiceDetail'
import BookingForm from './pages/BookingForm'

export default function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 60 })
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <ScrollManager />
      <Navbar />

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/hiring" element={<PageTransition><Hiring /></PageTransition>} />
            <Route path="/apply" element={<PageTransition><ApplyForm /></PageTransition>} />
            <Route path="/services/:slug" element={<PageTransition><ServiceDetail /></PageTransition>} />
            <Route path="/booking" element={<PageTransition><BookingForm /></PageTransition>} />
            <Route path="*" element={<PageTransition><Home /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </>
  )
}
