import { useState, useEffect } from 'react'
import { 
  Camera, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Instagram, 
  MapPin, 
  Menu, 
  Phone, 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  Users, 
  X,
  Clock,
  Award,
  ArrowRight
} from 'lucide-react'

// Image Database for Gallery
const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'live',
    title: 'Keseruan Wedding Event',
    description: 'Mitra Klak Klik Kluk di acara pernikahan adat Jawa modern.',
    url: '/photobooth-3.jpeg'
  },
  {
    id: 2,
    category: 'live',
    title: 'Corporate Anniversary Party',
    description: 'Dokumentasi instan tamu VIP dengan layout kustom corporate.',
    url: '/photobooth-1.jpeg'
  },
  {
    id: 3,
    category: 'live',
    title: 'Wisuda & Graduation Day',
    description: 'Momen kelulusan universitas yang diabadikan secara instan.',
    url: '/photobooth-2.jpeg'
  },
  {
    id: 4,
    category: 'setup',
    title: 'Hardware Setup Compact',
    description: 'Body box custom premium dengan lighting studio & PC Core i7 terintegrasi.',
    url: 'https://images.unsplash.com/photo-1453060113865-968ce1ad036b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 5,
    category: 'setup',
    title: 'Studio Lighting Setup',
    description: 'Pencahayaan ring-light & flash berkualitas tinggi menghasilkan cetakan jernih.',
    url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 6,
    category: 'frame',
    title: 'Koleksi Layout Cetak / Template Frame',
    description: 'Ratusan pilihan frame modern, minimalis, dan tematik yang selalu di-update.',
    url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop'
  }
]

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [galleryFilter, setGalleryFilter] = useState('all')
  const [activeLightbox, setActiveLightbox] = useState<number | null>(null)
  
  // Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  // Draggable WhatsApp Button State
  const [position, setPosition] = useState({ x: -1, y: -1 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [hasMoved, setHasMoved] = useState(false)
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })

  // Initialize position in bottom-right corner safely on client side
  useEffect(() => {
    setPosition({
      x: window.innerWidth - 64, // 16px padding + 48px width
      y: window.innerHeight - 80  // 32px padding + 48px width
    })
  }, [])

  // Stay inside viewport boundary on window resize
  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => {
        const maxX = window.innerWidth - 64
        const maxY = window.innerHeight - 64
        return {
          x: Math.min(Math.max(16, prev.x), maxX),
          y: Math.min(Math.max(16, prev.y), maxY)
        }
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleMouseDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0) return // Left click only
    setIsDragging(true)
    setHasMoved(false)
    setStartPos({ x: e.clientX, y: e.clientY })
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    })
    e.preventDefault()
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLAnchorElement>) => {
    const touch = e.touches[0]
    setIsDragging(true)
    setHasMoved(false)
    setStartPos({ x: touch.clientX, y: touch.clientY })
    setDragOffset({
      x: touch.clientX - position.x,
      y: touch.clientY - position.y
    })
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      
      const distance = Math.sqrt(Math.pow(e.clientX - startPos.x, 2) + Math.pow(e.clientY - startPos.y, 2))
      if (distance > 5) {
        setHasMoved(true)
      }

      const maxX = window.innerWidth - 64
      const maxY = window.innerHeight - 64
      const newX = Math.min(Math.max(16, e.clientX - dragOffset.x), maxX)
      const newY = Math.min(Math.max(16, e.clientY - dragOffset.y), maxY)
      setPosition({ x: newX, y: newY })
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return
      
      const touch = e.touches[0]
      const distance = Math.sqrt(Math.pow(touch.clientX - startPos.x, 2) + Math.pow(touch.clientY - startPos.y, 2))
      if (distance > 5) {
        setHasMoved(true)
      }

      const maxX = window.innerWidth - 64
      const maxY = window.innerHeight - 64
      const newX = Math.min(Math.max(16, touch.clientX - dragOffset.x), maxX)
      const newY = Math.min(Math.max(16, touch.clientY - dragOffset.y), maxY)
      setPosition({ x: newX, y: newY })
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
      window.addEventListener('touchmove', handleTouchMove)
      window.addEventListener('touchend', handleMouseUp)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleMouseUp)
    }
  }, [isDragging, dragOffset, startPos])

  // WhatsApp link generator
  const getWaLink = (message: string) => {
    const encoded = encodeURIComponent(message)
    return `https://wa.me/628990749988?text=${encoded}`
  }

  // Animation on scroll trigger
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.fade-in-up')
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const isVisible = rect.top <= window.innerHeight * 0.85
        if (isVisible) {
          el.classList.add('active')
        }
      })
    }
    window.addEventListener('scroll', handleScroll)
    // Run once on mount to capture elements in viewport
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const filteredGallery = galleryFilter === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === galleryFilter)

  const faqs = [
    {
      q: "Bagaimana sistem pembagian keuntungan kemitraan ini?",
      a: "100% keuntungan operasional dari jasa sewa photobooth sepenuhnya menjadi milik Anda. Kami tidak memungut royalti maupun franchise fee bulanan. Anda hanya membayar biaya lisensi software premium jika memerlukan update tahunan di luar paket."
    },
    {
      q: "Berapa lama estimasi balik modal (ROI)?",
      a: "Berdasarkan data mitra rata-rata di lapangan, dengan harga sewa Rp 1.5 - Rp 3 Juta per event dan rata-rata mendapatkan 4-6 event per bulan, Anda dapat mencapai BEP/balik modal dalam waktu 3 hingga 5 bulan saja."
    },
    {
      q: "Apakah software photobooth ini mudah dioperasikan pemula?",
      a: "Sangat mudah. Software Klak Klik Kluk dirancang dengan UI yang bersih dan intuitif (Plug & Play). Anda hanya memerlukan satu operator untuk menyalakan alat, memilih template, dan mengawasi jalannya cetak. Panduan video lengkap & manual book sudah disediakan."
    },
    {
      q: "Bagaimana proses pengiriman dan training jika saya di luar Jawa?",
      a: "Kami melayani pengiriman aman ke seluruh kota dan pulau di Indonesia menggunakan ekspedisi kargo khusus dengan packing kayu asuransi. Training operasional dilakukan secara online intensif melalui video call, tutorial detail, serta pendampingan langsung via WhatsApp Group Support."
    },
    {
      q: "Apakah hardware mendapatkan garansi resmi?",
      a: "Ya, seluruh komponen hardware utama seperti Mini PC Core i7, Monitor Touchscreen, Kamera, dan Printer memiliki garansi distributor resmi masing-masing selama 1 tahun. Tim support teknis kami siap memandu proses klaim jika terjadi kendala."
    }
  ]

  return (
    <div className="font-sans min-h-screen text-deep-navy bg-ice-blue selection:bg-brand-blue selection:text-white overflow-x-hidden">
      
      {/* Sticky Header / Navbar */}
      <header className="sticky top-0 z-50 w-full glass-panel border-b border-brand-blue/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src="/logo-klakklikluk.png" alt="Logo Klak Klik Kluk" className="h-12 w-auto object-contain" />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#beranda" className="text-sm font-semibold hover:text-brand-blue transition-colors duration-200">Beranda</a>
            <a href="#tentang" className="text-sm font-semibold hover:text-brand-blue transition-colors duration-200">Tentang Kami</a>
            <a href="#keunggulan" className="text-sm font-semibold hover:text-brand-blue transition-colors duration-200">Keunggulan</a>
            <a href="#galeri" className="text-sm font-semibold hover:text-brand-blue transition-colors duration-200">Galeri</a>
            <a href="#paket" className="text-sm font-semibold hover:text-brand-blue transition-colors duration-200">Paket Usaha</a>
            <a href="#faq" className="text-sm font-semibold hover:text-brand-blue transition-colors duration-200">FAQ</a>
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:block">
            <a 
              href={getWaLink("Halo Klak Klik Kluk, saya ingin berkonsultasi mengenai kemitraan photobooth mobile.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <Phone className="w-4 h-4 mr-2" />
              Konsultasi Kemitraan
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-brand-blue/5 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 text-brand-blue" /> : <Menu className="w-6 h-6 text-brand-blue" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass-panel border-b border-brand-blue/10 animate-fade-in">
            <div className="px-4 pt-2 pb-6 space-y-3 shadow-inner">
              <a 
                href="#beranda" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-brand-blue/5 hover:text-brand-blue"
              >
                Beranda
              </a>
              <a 
                href="#tentang" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-brand-blue/5 hover:text-brand-blue"
              >
                Tentang Kami
              </a>
              <a 
                href="#keunggulan" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-brand-blue/5 hover:text-brand-blue"
              >
                Keunggulan
              </a>
              <a 
                href="#galeri" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-brand-blue/5 hover:text-brand-blue"
              >
                Galeri
              </a>
              <a 
                href="#paket" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-brand-blue/5 hover:text-brand-blue"
              >
                Paket Usaha
              </a>
              <a 
                href="#faq" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-brand-blue/5 hover:text-brand-blue"
              >
                FAQ
              </a>
              <a 
                href={getWaLink("Halo Klak Klik Kluk, saya ingin berkonsultasi mengenai kemitraan photobooth mobile.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-4 inline-flex items-center justify-center px-5 py-3 rounded-full bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-base shadow-md cursor-pointer"
              >
                <Phone className="w-5 h-5 mr-2" />
                Konsultasi Kemitraan (WA)
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="beranda" className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden bg-gradient-to-b from-ice-blue via-off-white to-white">
        
        {/* Abstract Background Orbs (Premium Glow) */}
        <div className="absolute top-1/4 -left-36 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute bottom-10 -right-36 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Text Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              
              {/* Trust Badges Marquee Static */}
              <div className="inline-flex flex-wrap justify-center lg:justify-start gap-2 animate-float">
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-brand-blue border border-brand-blue/15 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Ready to Deploy
                </span>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-brand-blue border border-brand-blue/15 shadow-sm">
                  <TrendingUp className="w-3.5 h-3.5 mr-1" /> High ROI (Cepat BEP)
                </span>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-brand-blue border border-brand-blue/15 shadow-sm">
                  <Users className="w-3.5 h-3.5 mr-1" /> Full Support & Training
                </span>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-brand-blue border border-brand-blue/15 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 mr-1" /> Software Original
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-deep-navy leading-[1.1]">
                Bisnis Photobooth Mobile <br />
                <span className="bg-gradient-to-r from-brand-blue to-electric-blue bg-clip-text text-transparent">
                  Auto Cuan & Siap Jalan!
                </span>
              </h1>
              
              <p className="text-lg text-muted-slate max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Solusi kemitraan photobooth modern dengan software premium berlisensi kustom, paket hardware lengkap 100% plug & play, dan bimbingan operasional intensif langsung dari Kudus.
              </p>

              {/* Dual CTA Buttons */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                <a 
                  href="#paket" 
                  className="px-6 py-3.5 rounded-full bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-base shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Lihat Paket Usaha
                </a>
                <a 
                  href={getWaLink("Halo Klak Klik Kluk, saya ingin konsultasi mengenai kemitraan bisnis photobooth.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full bg-white hover:bg-ice-blue text-brand-blue border-2 border-brand-blue/20 hover:border-brand-blue text-center font-bold text-base transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer"
                >
                  <svg className="w-5 h-5 mr-2 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.588 1.45 5.416 1.451 5.38 0 9.758-4.379 9.761-9.762.002-2.607-1.01-5.059-2.85-6.902C17.135 2.098 14.685 1.08 12.08 1.08c-5.385 0-9.763 4.38-9.766 9.763-.001 1.897.5 3.743 1.452 5.347l-.956 3.49 3.57-.936c1.554.848 3.3.136 3.3.136zm11.374-7.234c-.3-.15-1.774-.875-2.046-.975-.272-.1-.47-.15-.668.15-.198.3-.765.975-.937 1.175-.172.2-.343.225-.643.075-.3-.15-1.267-.467-2.413-1.49-1.127-1.005-1.888-2.247-2.11-2.622-.22-.375-.023-.578.127-.727.136-.134.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C8.908 6.84 8.24 5.2 7.962 4.525c-.27-.65-.54-.562-.738-.572-.19-.01-.41-.013-.628-.013-.218 0-.573.082-.873.407-.3.325-1.148 1.125-1.148 2.741 0 1.616 1.177 3.178 1.34 3.402.164.225 2.316 3.537 5.61 4.96.783.338 1.395.54 1.872.69.787.25 1.5.215 2.066.13.632-.095 1.774-.725 2.022-1.425.248-.7.248-1.3.173-1.425-.074-.125-.272-.2-.572-.35z" />
                  </svg>
                  Hubungi Tim WA
                </a>
              </div>
            </div>

            {/* Visual Hero Image Container */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[420px] lg:max-w-none">
                {/* Decorative background border frame (Nested layout concept) */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-electric-blue rounded-3xl transform rotate-3 scale-102 opacity-10 -z-10"></div>
                
                {/* Main Image Frame */}
                <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-xl shadow-brand-blue/15">
                  <img 
                    src="/photobooth-1.jpeg" 
                    alt="Klak Klik Kluk Photobooth Booth Setup" 
                    className="w-full h-[450px] object-cover hover:scale-103 transition-transform duration-500"
                  />
                  {/* Glassmorphic Tag Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 glass-panel border border-white/20 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-brand-blue uppercase tracking-wider">Mulai Bisnismu</p>
                      <h4 className="font-extrabold text-deep-navy text-base">Photobooth Kemitraan Kudus</h4>
                    </div>
                    <div className="bg-brand-blue text-white rounded-full p-2.5">
                      <Camera className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Floating Micro elements */}
                <div className="absolute -top-6 -left-6 bg-white p-3 rounded-2xl shadow-lg border border-brand-blue/10 flex items-center space-x-2 animate-bounce-slow">
                  <div className="bg-gold/10 text-gold p-2 rounded-xl">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-slate uppercase">Premium Quality</p>
                    <p className="text-xs font-extrabold text-deep-navy">Hardware Terbaik</p>
                  </div>
                </div>

                <div className="absolute -bottom-6 -right-6 bg-white p-3 rounded-2xl shadow-lg border border-brand-blue/10 flex items-center space-x-2">
                  <div className="bg-brand-blue/10 text-brand-blue p-2 rounded-xl">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-slate uppercase">Setup Time</p>
                    <p className="text-xs font-extrabold text-deep-navy">10 Mnt Plug & Play</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-5 order-last lg:order-first">
              <div className="relative rounded-3xl overflow-hidden shadow-lg border-8 border-ice-blue">
                <img 
                  src="/photobooth-2.jpeg" 
                  alt="Keseruan Tamu Wedding Photobooth" 
                  className="w-full h-[380px] object-cover"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-block px-3 py-1 rounded-md bg-brand-blue/10 text-brand-blue font-bold text-xs uppercase tracking-wider">
                Tentang Kami
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-deep-navy">
                Inovasi Cetak Foto Instan Untuk Setiap Kebahagiaan Event kalian.
              </h2>
              <div className="w-16 h-1.5 bg-brand-blue rounded-full"></div>
              <p className="text-base text-muted-slate leading-relaxed font-medium">
                Berawal dari tren industri event, pesta, dan wedding yang semakin masif membutuhkan dokumentasi instan yang seru dan berkesan. **Klak Klik Kluk** hadir membawa inovasi paket photobooth mobile yang ringkas, stylish, dan siap menghasilkan omzet jutaan rupiah per event bagi mitra usaha kami tanpa ribet instalasi teknis yang membingungkan.
              </p>
              <p className="text-base text-muted-slate leading-relaxed font-medium">
                Kini kami telah dipercaya melayani kemitraan di berbagai kota dengan basis operasional utama di Kabupaten Kudus, Jawa Tengah. Kami berkomitmen untuk selalu menghadirkan kombinasi hardware original bergaransi dan software premium berlisensi seumur hidup demi kelancaran bisnis para mitra kami.
              </p>
              <div className="pt-2">
                <a 
                  href="#paket" 
                  className="inline-flex items-center text-brand-blue font-bold text-base hover:text-brand-blue-hover transition-colors group cursor-pointer"
                >
                  Pilih paket kemitraan Anda sekarang 
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="keunggulan" className="py-20 lg:py-28 bg-off-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="px-3 py-1 rounded-md bg-brand-blue/10 text-brand-blue font-bold text-xs uppercase tracking-wider">
              Keunggulan Kemitraan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-deep-navy">
              Mengapa Memilih Klak Klik Kluk?
            </h2>
            <p className="text-base text-muted-slate font-medium">
              Alasan mengapa ratusan mitra mempercayakan bisnis photobooth mereka kepada kami.
            </p>
          </div>

          {/* Grid Layout Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl border border-brand-blue/5 hover:border-brand-blue/20 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-deep-navy mb-3">100% Plug & Play</h3>
                <p className="text-sm text-muted-slate leading-relaxed font-medium">
                  Seluruh alat di-install rapi di dalam custom box. Sampai di lokasi event, hanya perlu colok listrik 10 menit langsung siap pakai.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl border border-brand-blue/5 hover:border-brand-blue/20 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-6">
                  <Camera className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-deep-navy mb-3">Software Premium & Update</h3>
                <p className="text-sm text-muted-slate leading-relaxed font-medium">
                  Dilengkapi lisensi kustom software khusus, fitur cetak instan super cepat, template frame kustom melimpah, dan update gratis selamanya.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl border border-brand-blue/5 hover:border-brand-blue/20 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-deep-navy mb-3">Hardware & Garansi</h3>
                <p className="text-sm text-muted-slate leading-relaxed font-medium">
                  Semua unit memakai komponen original bergaransi resmi 1 tahun: Mini PC Core i7, Printer super cepat, dan kamera resolusi tinggi.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-8 rounded-2xl border border-brand-blue/5 hover:border-brand-blue/20 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-deep-navy mb-3">Blueprint Marketing</h3>
                <p className="text-sm text-muted-slate leading-relaxed font-medium">
                  Akses ke komunitas mitra nasional, sharing strategi jualan, SOP operator, serta materi promosi lengkap gratis untuk branding lokal Anda.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeri" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="px-3 py-1 rounded-md bg-brand-blue/10 text-brand-blue font-bold text-xs uppercase tracking-wider">
              Galeri Kemitraan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-deep-navy">
              Portofolio & Galeri Aktivitas
            </h2>
            <p className="text-base text-muted-slate font-medium">
              Lihat langsung dokumentasi unit kerja, cetakan frame, dan keseruan event bersama photobooth mitra kami.
            </p>
          </div>

          {/* Categories Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button 
              onClick={() => setGalleryFilter('all')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer ${
                galleryFilter === 'all' 
                  ? 'bg-brand-blue text-white shadow-md' 
                  : 'bg-ice-blue hover:bg-brand-blue/5 text-brand-blue'
              }`}
            >
              Semua Foto
            </button>
            <button 
              onClick={() => setGalleryFilter('live')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer ${
                galleryFilter === 'live' 
                  ? 'bg-brand-blue text-white shadow-md' 
                  : 'bg-ice-blue hover:bg-brand-blue/5 text-brand-blue'
              }`}
            >
              Aktivitas Event Live
            </button>
            <button 
              onClick={() => setGalleryFilter('setup')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer ${
                galleryFilter === 'setup' 
                  ? 'bg-brand-blue text-white shadow-md' 
                  : 'bg-ice-blue hover:bg-brand-blue/5 text-brand-blue'
              }`}
            >
              Hardware & Setup
            </button>
            <button 
              onClick={() => setGalleryFilter('frame')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer ${
                galleryFilter === 'frame' 
                  ? 'bg-brand-blue text-white shadow-md' 
                  : 'bg-ice-blue hover:bg-brand-blue/5 text-brand-blue'
              }`}
            >
              Hasil Cetak / Frame
            </button>
          </div>

          {/* Masonry / Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredGallery.map((item, index) => (
              <div 
                key={item.id} 
                className="group relative rounded-2xl overflow-hidden bg-ice-blue shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                onClick={() => setActiveLightbox(index)}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-deep-navy/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h4 className="text-white font-extrabold text-lg leading-tight mb-1">{item.title}</h4>
                  <p className="text-white/80 text-xs font-semibold leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox / Modal */}
      {activeLightbox !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button 
            onClick={() => setActiveLightbox(null)}
            className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition-colors focus:outline-none"
            aria-label="Tutup Preview"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-4xl max-h-[80vh] w-full flex flex-col items-center">
            <img 
              src={filteredGallery[activeLightbox].url} 
              alt={filteredGallery[activeLightbox].title} 
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
            />
            <div className="text-center mt-6 max-w-xl">
              <h3 className="text-white font-extrabold text-xl mb-2">
                {filteredGallery[activeLightbox].title}
              </h3>
              <p className="text-white/70 text-sm font-semibold">
                {filteredGallery[activeLightbox].description}
              </p>
            </div>
            
            {/* Modal Navigation Controls */}
            <div className="flex space-x-6 mt-4">
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveLightbox((prev) => prev !== null && prev > 0 ? prev - 1 : filteredGallery.length - 1)
                }}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold transition-colors cursor-pointer"
              >
                Sebelumnya
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveLightbox((prev) => prev !== null && prev < filteredGallery.length - 1 ? prev + 1 : 0)
                }}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold transition-colors cursor-pointer"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pricing Section (Paket Kemitraan) */}
      <section id="paket" className="py-20 lg:py-28 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="px-3 py-1 rounded-md bg-brand-blue/10 text-brand-blue font-bold text-xs uppercase tracking-wider">
              Paket Kemitraan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-deep-navy">
              Pilih Paket Usaha Mobile Photobooth Anda
            </h2>
            <p className="text-base text-muted-slate font-medium">
              Satu kali investasi untuk kepemilikan alat penuh tanpa bagi hasil (royalti 0%).
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            
            {/* Paket 1: Mini */}
            <div className="bg-white rounded-3xl border border-brand-blue/5 p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div>
                <div className="mb-6">
                  <h3 className="text-2xl font-extrabold text-deep-navy">Paket Mini</h3>
                  <p className="text-sm font-semibold text-muted-slate mt-1">Sangat cocok untuk pemula & event skala kecil.</p>
                </div>
                <div className="mb-8">
                  <span className="text-base font-extrabold text-brand-blue">Rp</span>
                  <span className="text-4xl sm:text-5xl font-extrabold text-deep-navy tracking-tight">25 Juta</span>
                </div>
                
                <hr className="border-brand-blue/5 mb-8" />
                
                <h4 className="text-sm font-bold text-deep-navy mb-4">Spesifikasi Hardware & Software:</h4>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Body Box Custom (Compact / Ringan)</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Monitor Touchscreen 15.6 Inch</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Lampu Flash Studio Standar</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Mini PC Core i7 (16 GB RAM / 256 GB SSD)</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Software Premium berlisensi kustom</span>
                  </li>
                </ul>
              </div>
              <a 
                href={getWaLink("Halo Klak Klik Kluk, saya tertarik dengan Kemitraan Paket Mini (Rp 25 Juta). Bisa konsultasi lebih lanjut?")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-4 px-6 rounded-2xl bg-white hover:bg-brand-blue/5 text-brand-blue border-2 border-brand-blue/20 hover:border-brand-blue text-center font-bold text-base transition-all duration-200 cursor-pointer"
              >
                Pilih Paket Mini
              </a>
            </div>

            {/* Paket 2: Best Seller (Highlighted - Brand Blue Solid background) */}
            <div className="relative bg-brand-blue rounded-3xl p-8 flex flex-col justify-between shadow-xl shadow-brand-blue/25 hover:shadow-2xl hover:shadow-brand-blue/30 transition-all duration-300 hover:-translate-y-1.5 text-white">
              
              {/* Highlight Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-deep-navy text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                Paling Banyak Dipilih
              </div>

              <div>
                <div className="mb-6 mt-2">
                  <h3 className="text-2xl font-extrabold">Paket Best Seller</h3>
                  <p className="text-sm font-semibold text-white/80 mt-1">Paket lengkap berkualitas tinggi yang paling cepat balik modal.</p>
                </div>
                <div className="mb-8">
                  <span className="text-base font-extrabold text-electric-blue-light">Rp</span>
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">35 Juta</span>
                </div>
                
                <hr className="border-white/10 mb-8" />
                
                <h4 className="text-sm font-bold mb-4">Spesifikasi Hardware & Software:</h4>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <div className="bg-white/10 text-white p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold">Body Box Custom Premium (Durable)</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-white/10 text-white p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold">Monitor Touchscreen 15.6 Inch</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-white/10 text-white p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold">Lampu Flash Pro Studio & Beauty Dish</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-white/10 text-white p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold">Printer Photo Inkjet 6 Warna (Hasil Cetak Tajam)</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-white/10 text-white p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold">Webcam Logitech 4K (Kamera Jernih)</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-white/10 text-white p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold">Software Premium berlisensi kustom</span>
                  </li>
                </ul>
              </div>
              <a 
                href={getWaLink("Halo Klak Klik Kluk, saya tertarik dengan Kemitraan Paket Best Seller (Rp 35 Juta). Bisa konsultasi lebih lanjut?")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-4 px-6 rounded-2xl bg-white hover:bg-ice-blue text-brand-blue text-center font-bold text-base shadow-md transition-all duration-200 hover:scale-103 active:scale-97 cursor-pointer"
              >
                Pilih Paket Best Seller
              </a>
            </div>

            {/* Paket 3: Premium */}
            <div className="bg-white rounded-3xl border border-brand-blue/5 p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div>
                <div className="mb-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-extrabold text-deep-navy">Paket Premium</h3>
                    <span className="px-2.5 py-1 text-[10px] font-extrabold bg-brand-blue/5 text-brand-blue rounded-md uppercase tracking-wider border border-brand-blue/10">High Output</span>
                  </div>
                  <p className="text-sm font-semibold text-muted-slate mt-1">Performa super cepat untuk event skala besar & korporat.</p>
                </div>
                <div className="mb-8">
                  <span className="text-base font-extrabold text-brand-blue">Rp</span>
                  <span className="text-4xl sm:text-5xl font-extrabold text-deep-navy tracking-tight">70 Juta</span>
                </div>
                
                <hr className="border-brand-blue/5 mb-8" />
                
                <h4 className="text-sm font-bold text-deep-navy mb-4">Spesifikasi Hardware & Software:</h4>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Body Box Custom Premium (Eksklusif Model)</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Monitor Touchscreen 15.6 Inch</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Lampu Flash Pro Studio & Beauty Dish</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Printer DNP Auto Cutting (High Speed Professional)</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Webcam Logitech 4K (Ultra HD)</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-blue/10 text-brand-blue p-1 rounded-full mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-muted-slate">Software Premium berlisensi kustom</span>
                  </li>
                </ul>
              </div>
              <a 
                href={getWaLink("Halo Klak Klik Kluk, saya tertarik dengan Kemitraan Paket Premium (Rp 70 Juta). Bisa konsultasi lebih lanjut?")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-4 px-6 rounded-2xl bg-white hover:bg-brand-blue/5 text-brand-blue border-2 border-brand-blue/20 hover:border-brand-blue text-center font-bold text-base transition-all duration-200 cursor-pointer"
              >
                Pilih Paket Premium
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section (Accordion) */}
      <section id="faq" className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="px-3 py-1 rounded-md bg-brand-blue/10 text-brand-blue font-bold text-xs uppercase tracking-wider">
              Tanya Jawab
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-deep-navy">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-base text-muted-slate font-medium">
              Informasi lengkap seputar operasional, pengiriman, dan garansi kemitraan photobooth.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="border border-brand-blue/10 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-deep-navy hover:text-brand-blue transition-colors duration-150 focus:outline-none"
                >
                  <span className="text-base sm:text-lg pr-4">{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-brand-blue shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-brand-blue shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-muted-slate leading-relaxed font-semibold border-t border-brand-blue/5 pt-4 bg-ice-blue/20">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-deep-navy text-white pt-16 pb-12 border-t border-brand-blue/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/5">
            
            {/* Brand Brief Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-2">
                <img src="/logo-klakklikluk.png" alt="Logo Klak Klik Kluk" className="h-12 w-auto object-contain brightness-0 invert" />
              </div>
              <p className="text-sm text-muted-slate leading-relaxed font-semibold max-w-sm">
                Inovasi kemitraan bisnis photobooth modern, terpercaya, dan 100% plug & play dari Kudus, Jawa Tengah. Bantu Anda memulai bisnis event cemerlang.
              </p>
              
              {/* Social Medias */}
              <div className="flex space-x-4 pt-2">
                <a 
                  href="https://www.instagram.com/klakklikluk_id" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-white/5 hover:bg-brand-blue text-white p-3 rounded-full transition-colors duration-200"
                  aria-label="Instagram Profile"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.tiktok.com/@klakklikluk.id" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-white/5 hover:bg-brand-blue text-white p-3 rounded-full transition-colors duration-200 flex items-center justify-center font-bold text-sm tracking-tighter"
                  aria-label="TikTok Profile"
                >
                  T
                </a>
              </div>
            </div>

            {/* Nav Menu Column */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">Navigasi Website</h4>
              <ul className="space-y-2.5">
                <li><a href="#beranda" className="text-sm font-semibold text-muted-slate hover:text-white transition-colors">Beranda</a></li>
                <li><a href="#tentang" className="text-sm font-semibold text-muted-slate hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#keunggulan" className="text-sm font-semibold text-muted-slate hover:text-white transition-colors">Keunggulan</a></li>
                <li><a href="#galeri" className="text-sm font-semibold text-muted-slate hover:text-white transition-colors">Galeri Foto</a></li>
                <li><a href="#paket" className="text-sm font-semibold text-muted-slate hover:text-white transition-colors">Paket Kemitraan</a></li>
              </ul>
            </div>

            {/* Address & Contact Column */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">Hubungi Kami</h4>
              <ul className="space-y-3">
                <li className="flex items-start text-sm text-muted-slate font-semibold leading-relaxed">
                  <MapPin className="w-5 h-5 text-brand-blue shrink-0 mr-3 mt-0.5" />
                  <span>
                    Jl. Museum Kretek No. 10, Getas, Getas Pejaten, Kec. Jati, Kabupaten Kudus, Jawa Tengah 59343
                  </span>
                </li>
                <li className="flex items-center text-sm text-muted-slate font-semibold">
                  <Phone className="w-5 h-5 text-brand-blue shrink-0 mr-3" />
                  <span>0899-074-9988</span>
                </li>
              </ul>
              {/* Direct Maps Link */}
              <div className="pt-2">
                <a 
                  href="https://maps.google.com/?q=Jl. Museum Kretek No. 10, Getas, Getas Pejaten, Kec. Jati, Kudus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold text-brand-blue hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 mr-1.5" /> Google Maps Pin Lokasi
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-bold text-muted-slate space-y-4 sm:space-y-0">
            <p>&copy; {new Date().getFullYear()} klakklikluk.com. All Rights Reserved.</p>
            <p>Made with ❤️ in Kudus, Jawa Tengah.</p>
          </div>

        </div>
      </footer>

      {/* Floating Draggable WhatsApp CTA Widget */}
      {position.x !== -1 && (
        <a 
          href={getWaLink("Halo Klak Klik Kluk, saya ingin berkonsultasi mengenai kemitraan photobooth mobile.")}
          target="_blank"
          rel="noopener noreferrer"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onClick={(e) => {
            if (hasMoved) {
              e.preventDefault()
            }
          }}
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            position: 'fixed',
            touchAction: 'none'
          }}
          className={`z-50 w-12 h-12 rounded-full shadow-md hover:shadow-lg flex items-center justify-center cursor-grab active:cursor-grabbing transition-shadow duration-200 select-none ${
            isDragging ? 'shadow-xl scale-105 active:scale-105' : 'wa-pulse'
          }`}
          aria-label="Hubungi WhatsApp (Bisa diseret)"
        >
          <img src="/whatsapp-icon.png" alt="WhatsApp Icon" className="w-full h-full object-contain pointer-events-none rounded-full" />
        </a>
      )}

    </div>
  )
}
