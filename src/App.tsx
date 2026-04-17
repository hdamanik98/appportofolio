import { useState, useEffect } from 'react'
import { 
  Menu, X, ChevronDown, Linkedin, Instagram, Youtube, Mail, 
  Briefcase, Users, TrendingUp, Lightbulb, ArrowRight, 
  Download, MessageCircle, Award, Target
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  const navItems = [
    { label: 'Beranda', id: 'hero' },
    { label: 'Tentang', id: 'about' },
    { label: 'Pengalaman', id: 'experience' },
    { label: 'Portofolio', id: 'portfolio' },
    { label: 'Layanan', id: 'services' },
    { label: 'Kontak', id: 'contact' },
  ]

  const skills = [
    { name: 'Human Resource Management', icon: Users },
    { name: 'Leadership & Team Building', icon: Briefcase },
    { name: 'Digital Strategy', icon: Lightbulb },
    { name: 'Business Development', icon: TrendingUp },
  ]

  const experiences = [
    {
      title: 'HRD Manager',
      company: 'Palm Oil Industry',
      period: '2020 - Present',
      description: 'Memimpin tim HRD untuk mengelola sumber daya manusia di perusahaan kelapa sawit, mengimplementasikan strategi rekrutmen, pengembangan karyawan, dan budaya kerja yang positif.',
    },
    {
      title: 'HR Supervisor',
      company: 'Non-Bank Finance',
      period: '2017 - 2020',
      description: 'Mengelola operasional HR, pengembangan talenta, dan memastikan kepatuhan regulasi di industri keuangan non-bank.',
    },
    {
      title: 'HR Officer',
      company: 'Electronics Manufacturing',
      period: '2014 - 2017',
      description: 'Menangani rekrutmen, pelatihan karyawan, dan pengelolaan hubungan industrial di sektor manufaktur elektronik.',
    },
    {
      title: 'Management Trainee',
      company: 'FMCG Company',
      period: '2012 - 2014',
      description: 'Program pengembangan manajemen dengan rotasi di berbagai departemen termasuk HR, Operations, dan Sales.',
    },
  ]

  const projects = [
    {
      title: 'HR Digital Transformation',
      category: 'Human Resources',
      image: '/project-hr.jpg',
      description: 'Transformasi sistem HR dari manual ke digital, meningkatkan efisiensi proses rekrutmen dan pengelolaan karyawan.',
    },
    {
      title: 'Digital Product Launch',
      category: 'Digital Business',
      image: '/project-digital.jpg',
      description: 'Pengembangan dan peluncuran produk digital untuk mendukung pertumbuhan bisnis dan ekspansi pasar.',
    },
    {
      title: 'Sustainable Palm Oil Initiative',
      category: 'Agriculture',
      image: '/project-palm.jpg',
      description: 'Program keberlanjutan di industri kelapa sawit dengan fokus pada kesejahteraan pekerja dan praktik HR yang bertanggung jawab.',
    },
    {
      title: 'FMCG Distribution Optimization',
      category: 'Supply Chain',
      image: '/project-fmcg.jpg',
      description: 'Optimasi distribusi produk FMCG dengan implementasi teknologi dan peningkatan efisiensi supply chain.',
    },
  ]

  const services = [
    {
      title: 'Konsultasi HR',
      description: 'Solusi lengkap untuk kebutuhan human resources perusahaan Anda, dari rekrutmen hingga pengembangan karyawan.',
      icon: Users,
    },
    {
      title: 'Digital Strategy',
      description: 'Bantu bisnis Anda bertransformasi digital dengan strategi yang tepat dan terukur.',
      icon: Lightbulb,
    },
    {
      title: 'Leadership Coaching',
      description: 'Program coaching untuk mengembangkan kemampuan kepemimpinan tim dan manajemen.',
      icon: Target,
    },
    {
      title: 'Business Development',
      description: 'Konsultasi pengembangan bisnis dengan pendekatan praktis berdasarkan pengalaman industri.',
      icon: TrendingUp,
    },
  ]

  const testimonials = [
    {
      quote: 'Henry membantu kami membangun tim HR yang kuat. Pendekatannya yang people-first benar-benar membuat perbedaan.',
      author: 'Jordan Ellis',
      role: 'People Operations, Electronics',
    },
    {
      quote: 'Wawasan dan pengalaman Henry di berbagai industri memberikan perspektif unik yang sangat berharga.',
      author: 'Sarah Chen',
      role: 'CEO, Startup Tech',
    },
    {
      quote: 'Profesional, berpengalaman, dan selalu fokus pada hasil. Sangat merekomendasikan untuk kerja sama.',
      author: 'Michael Tan',
      role: 'HR Director, FMCG',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">HJ</span>
              </div>
              <span className={`font-semibold text-lg ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                Henry Jaya
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors hover:text-blue-500 ${
                    isScrolled ? 'text-gray-700' : 'text-white/90'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Hubungi Saya
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 ${isScrolled ? 'text-gray-900' : 'text-white'}`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  {item.label}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4"
              >
                Hubungi Saya
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img 
            src="/hero-bg.jpg" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-blue-600/70" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-blue-500/20 text-blue-100 border-blue-400/30">
                HR Professional & Digital Creator
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Craft Your Path.<br />
                <span className="text-blue-300">Share Your Impact.</span>
              </h1>
              <p className="text-lg text-white/80 max-w-xl leading-relaxed">
                Saya Henry Jaya, profesional HR dengan pengalaman di FMCG, elektronik, 
                keuangan, dan industri kelapa sawit. Mari bersama-sama membangun 
                sesuatu yang berarti.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={() => scrollToSection('portfolio')}
                  className="bg-white text-blue-900 hover:bg-gray-100 px-6"
                >
                  Lihat Portofolio
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 px-6"
                >
                  Hubungi Saya
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-blue-400/20 rounded-3xl blur-2xl" />
                <img 
                  src="/profile.jpg" 
                  alt="Henry Jaya" 
                  className="relative rounded-2xl shadow-2xl w-full max-w-md mx-auto"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/60" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="/profile.jpg" 
                alt="About Henry Jaya" 
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                Tentang Saya
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Perjalanan dari Shop Floor ke Leadership
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Dengan latar belakang yang beragam di FMCG, elektronik, keuangan non-bank, 
                dan industri kelapa sawit, saya membawa pendekatan people-first yang 
                dipadukan dengan pengetahuan bisnis yang praktis.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Setiap pengalaman membentuk cara saya memandang people management, 
                business growth, dan digital transformation. Saya percaya bahwa 
                kesuksesan dimulai dari orang-orang di dalam organisasi.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                {skills.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <skill.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 border-blue-200 mb-4">
              Pengalaman Kerja
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Perjalanan Karir Saya
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Pengalaman lintas industri yang membentuk perspektif dan keahlian saya
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-6 lg:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8">
                    <div className="lg:w-48 flex-shrink-0">
                      <Badge variant="outline" className="text-blue-600 border-blue-200">
                        {exp.period}
                      </Badge>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900">{exp.title}</h3>
                      <p className="text-blue-600 font-medium mt-1">{exp.company}</p>
                      <p className="text-gray-600 mt-3 leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 border-blue-200 mb-4">
              Portofolio
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Proyek & Pencapaian
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Berbagai proyek yang telah saya kerjakan di berbagai industri
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-gray-900">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{project.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 border-blue-200 mb-4">
              Layanan
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Apa yang Saya Tawarkan
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Solusi profesional untuk membantu pertumbuhan bisnis dan karir Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                    <service.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-blue-800 text-blue-100 border-blue-700 mb-4">
              Testimoni
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Apa Kata Mereka
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur border-white/20">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Award key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-white/90 italic mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="text-white font-semibold">{testimonial.author}</p>
                    <p className="text-white/60 text-sm">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <Badge className="bg-blue-100 text-blue-700 border-blue-200 mb-4">
                  Kontak
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                  Mari Berkolaborasi
                </h2>
                <p className="text-gray-600 mt-4 leading-relaxed">
                  Punya ide proyek atau ingin berdiskusi? Saya selalu terbuka untuk 
                  kolaborasi dan peluang baru. Hubungi saya melalui salah satu 
                  channel di bawah ini.
                </p>
              </div>

              <div className="space-y-4">
                <a 
                  href="mailto:info@henryjaya.top" 
                  className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium text-gray-900">info@henryjaya.top</p>
                  </div>
                </a>

                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Linkedin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">LinkedIn</p>
                    <p className="font-medium text-gray-900">Henry Jaya</p>
                  </div>
                </a>

                <a 
                  href="#" 
                  className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">WhatsApp</p>
                    <p className="font-medium text-gray-900">+62 812-3456-7890</p>
                  </div>
                </a>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Kirim Pesan
              </h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama
                    </label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="Nama Anda"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="email@anda.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subjek
                  </label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="Subjek pesan"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pesan
                  </label>
                  <textarea 
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tulis pesan Anda..."
                  />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3">
                  Kirim Pesan
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">HJ</span>
                </div>
                <span className="font-semibold text-xl">Henry Jaya</span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-md">
                HR Professional & Digital Creator dengan pengalaman di FMCG, elektronik, 
                keuangan, dan industri kelapa sawit. Membantu organisasi tumbuh 
                melalui people-first approach.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Navigasi</h4>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button 
                      onClick={() => scrollToSection(item.id)}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Sosial Media</h4>
              <div className="flex gap-4">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <Separator className="bg-gray-800" />

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2024 Henry Jaya. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
