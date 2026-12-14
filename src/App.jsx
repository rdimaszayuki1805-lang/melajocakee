import { useState } from 'react'

import {
  motion,
  useReducedMotion,
} from 'framer-motion'

import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Gift,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Star,
  X,
  CheckCircle,
} from 'lucide-react'

import Kemojo3D from './Kemojo3D.jsx'
import VirtualHost from './VirtualHost.jsx'

import logo from './images/logomelajo.png'
import kemojoImg from './images/kemojo 1.jpeg'
import talamImg from './images/talam 2.jpeg'
import pieImg from './images/pie 3.jpeg'
import brImg from './images/br 5.jpeg'
import bolgulImg from './images/bolgul 5.jpeg'

import './App.css'

// ==========================================
// KONFIGURASI WEBSITE
// ==========================================

// Masukkan kembali nomor WhatsApp asli
const WHATSAPP_NUMBER = '6282288486643'

const ADDRESS =
  'Jl. Akasia Ujung, Pangkalan Kerinci, Pelalawan, Riau, Indonesia'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(ADDRESS)

const MAP_EMBED =
  'https://maps.google.com/maps?q=' +
  encodeURIComponent(ADDRESS) +
  '&z=15&output=embed'

// ==========================================
// DATA PRODUK
// ==========================================

const products = [
  {
    id: 1,
    name: 'Bolu Kemojo',
    category: 'Signature Collection',
    price: 45000,
    image: kemojoImg,
    description:
      'Kue tradisional khas Riau dengan aroma pandan dan cita rasa manis gurih yang istimewa.',
  },
  {
    id: 2,
    name: 'Kue Talam',
    category: 'Traditional Collection',
    price: 25000,
    image: talamImg,
    description:
      'Perpaduan rasa manis dan gurih dalam setiap lapisan kue yang lembut.',
  },
  {
    id: 3,
    name: 'Pie',
    category: 'Sweet Collection',
    price: 30000,
    image: pieImg,
    description:
      'Sajian pie dengan cita rasa manis untuk menemani berbagai momen istimewa.',
  },
  {
    id: 4,
    name: 'Bolu Brownis',
    category: 'Cake Collection',
    price: 40000,
    image: brImg,
    description:
      'Pilihan bolu lembut dengan tampilan menarik untuk berbagai acara.',
  },
  {
    id: 5,
    name: 'Bolu Gulung',
    category: 'Favorite Collection',
    price: 35000,
    image: bolgulImg,
    description:
      'Bolu gulung dengan tekstur lembut yang cocok dinikmati bersama keluarga.',
  },
]

// ==========================================
// NAVIGASI
// ==========================================

const navigation = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Keunggulan', href: '#tentang' },
  { label: 'Menu', href: '#menu' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Lokasi', href: '#lokasi' },
]

// ==========================================
// BUKTI CEPAT
// ==========================================

const highlights = [
  {
    value: '05',
    title: 'Pilihan Menu',
    description: 'Beragam sajian istimewa',
  },
  {
    value: 'Riau',
    title: 'Cita Rasa Lokal',
    description: 'Terinspirasi kuliner Melayu',
  },
  {
    value: 'WA',
    title: 'Pemesanan Mudah',
    description: 'Langsung melalui WhatsApp',
  },
]

// ==========================================
// KEUNGGULAN
// ==========================================

const benefits = [
  {
    icon: Leaf,
    title: 'Cita Rasa Autentik',
    description:
      'Menghadirkan cita rasa kuliner khas Melayu yang menjadi bagian dari kekayaan kuliner Riau.',
  },
  {
    icon: Gift,
    title: 'Sajian untuk Setiap Momen',
    description:
      'Pilihan kue untuk keluarga, hantaran, oleh-oleh, maupun berbagai acara istimewa.',
  },
  {
    icon: MessageCircle,
    title: 'Pemesanan Praktis',
    description:
      'Pilih menu favorit dan lakukan pemesanan dengan mudah melalui WhatsApp.',
  },
]

// ==========================================
// DATA TESTIMONI
// ==========================================

// Masukkan testimoni asli pelanggan di sini.
// Contoh format:
// { name: 'Nama pelanggan', rating: 5,
//   message: 'Isi ulasan asli pelanggan' }

const testimonials = []

// ==========================================
// FORMAT RUPIAH
// ==========================================

const rupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)

// ==========================================
// ANIMASI SCROLL
// ==========================================

function Reveal({
  children,
  className = '',
  delay = 0,
}) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 24 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

// ==========================================
// MAIN APP
// ==========================================

function App() {
  const [mobileMenu, setMobileMenu] =
    useState(false)

  const [selectedProduct, setSelectedProduct] =
    useState(1)

  const [quantity, setQuantity] =
    useState(1)

  const [method, setMethod] =
    useState('Ambil sendiri')

  const reducedMotion = useReducedMotion()

  const product =
    products.find(
      (item) => item.id === selectedProduct
    ) || products[0]

  const total = product.price * quantity

  const today = new Date()

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  function chooseProduct(id) {
    setSelectedProduct(id)
    setQuantity(1)

    document
      .getElementById('pemesanan')
      ?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
  }

  function openWhatsApp(message) {
    if (!/^[1-9]\d{7,14}$/.test(WHATSAPP_NUMBER)) {
      alert('Nomor WhatsApp belum dikonfigurasi.')
      return
    }

    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(message)

    window.open(
      url,
      '_blank',
      'noopener,noreferrer'
    )
  }

  function submitOrder(event) {
    event.preventDefault()

    const form = new FormData(
      event.currentTarget
    )

    const name =
      String(form.get('nama') || '').trim()

    const phone =
      String(form.get('telepon') || '').trim()

    if (!name) {
      alert('Silakan masukkan nama lengkap.')
      return
    }

    if (!/^\+?\d{9,15}$/.test(phone)) {
      alert('Nomor WhatsApp tidak valid.')
      return
    }

    const message = [
      '*PEMESANAN MELAJO CAKE*',
      '',
      'Halo Melajo Cake, saya ingin memesan.',
      '',
      '*DATA PELANGGAN*',
      `Nama: ${name}`,
      `WhatsApp: ${phone}`,
      '',
      '*DETAIL PESANAN*',
      `Produk: ${product.name}`,
      `Jumlah: ${quantity}`,
      `Harga satuan: ${rupiah(product.price)}`,
      `Estimasi total: ${rupiah(total)}`,
      `Tanggal: ${form.get('tanggal')}`,
      `Metode: ${method}`,
      `Alamat: ${
        method === 'Pengantaran'
          ? form.get('alamat')
          : ADDRESS
      }`,
      `Catatan: ${form.get('catatan') || '-'}`,
      '',
      'Mohon konfirmasi ketersediaan dan harga akhir.',
      'Terima kasih.',
    ].join('\n')

    openWhatsApp(message)
  }

  return (
    <>
      {/* =================================
          01. NAVIGATION
      ================================= */}

      <header className="navbar">

        <div className="container nav-inner">

          <a href="#beranda" className="brand">

            <img
              src={logo}
              alt="Logo Melajo Cake"
            />

            <div className="brand-text">

              <span>Melajo Cake</span>

              <small>WARISAN RASA MELAYU</small>

            </div>

          </a>

          <nav
            className={
              mobileMenu
                ? 'nav-links open'
                : 'nav-links'
            }
          >

            {navigation.map((item) => (

              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenu(false)}
              >
                {item.label}
              </a>

            ))}

          </nav>

          <a
            href="#pemesanan"
            className="btn btn-gold nav-order"
          >
            <ShoppingBag size={17} />
            Pesan Sekarang
          </a>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() =>
              setMobileMenu(!mobileMenu)
            }
            aria-label="Buka navigasi"
            aria-expanded={mobileMenu}
          >

            {mobileMenu ? <X /> : <Menu />}

          </button>

        </div>

      </header>

      <main>

        {/* =================================
            02. HERO — 3D DIPERTAHANKAN
        ================================= */}

        <section
          id="beranda"
          className="hero-v2"
        >

          <div className="hero-blur hero-blur-one" />
          <div className="hero-blur hero-blur-two" />

          <div className="container hero-v2-grid">

            <Reveal className="hero-v2-content">

              <div className="hero-badge">

                <Sparkles size={14} />

                AUTHENTIC TASTE OF RIAU

              </div>

              <h1>

                Kelezatan Tradisional,

                <span>
                  Dalam Sentuhan Modern.
                </span>

              </h1>

              <p>
                Rasakan kehangatan cita rasa Melayu
                melalui Bolu Kemojo khas Riau dan
                berbagai pilihan kue istimewa
                dari Melajo Cake.
              </p>

              <div className="hero-v2-actions">

                <a
                  href="#pemesanan"
                  className="btn btn-gold"
                >

                  Pesan Sekarang
                  <ArrowUpRight size={18} />

                </a>

                <a
                  href="#menu"
                  className="btn btn-soft"
                >

                  Jelajahi Menu
                  <ArrowRight size={18} />

                </a>

              </div>

              <div className="hero-store-label">

                <MapPin size={17} />

                Pangkalan Kerinci, Riau

              </div>

            </Reveal>

            {/* Jangan hapus komponen 3D ini */}

            <div className="hero-v2-visual">

              <Kemojo3D
                products={products}
                onOrder={chooseProduct}
              />

            </div>

          </div>

        </section>

        {/* =================================
            03. QUICK HIGHLIGHTS
        ================================= */}

        <section className="quick-proof">

          <div className="container proof-grid">

            {highlights.map((item, index) => (

              <Reveal
                key={item.title}
                className="proof-item"
                delay={index * 0.1}
              >

                <strong>
                  {item.value}
                </strong>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.description}
                </p>

              </Reveal>

            ))}

          </div>

        </section>

        {/* =================================
            04. BENEFITS
        ================================= */}

        <section
          id="tentang"
          className="section benefits-section"
        >

          <div className="container">

            <Reveal className="section-heading">

              <span className="section-label">
                WHY MELAJO CAKE
              </span>

              <h2>
                Mengapa Memilih Melajo Cake?
              </h2>

              <p>
                Lebih dari sekadar kue, kami hadir
                untuk menemani setiap momen
                kebersamaanmu.
              </p>

            </Reveal>

            <div className="benefits-grid">

              {benefits.map((item, index) => {

                const Icon = item.icon

                return (

                  <Reveal
                    key={item.title}
                    delay={index * 0.12}
                  >

                    <motion.article
                      className="benefit-card"
                      whileHover={
                        reducedMotion
                          ? {}
                          : { y: -7 }
                      }
                    >

                      <div className="benefit-icon">

                        <Icon size={30} />

                      </div>

                      <h3>{item.title}</h3>

                      <p>{item.description}</p>

                    </motion.article>

                  </Reveal>

                )

              })}

            </div>

          </div>

        </section>

        {/* =================================
            05. PRODUCT CATALOG
        ================================= */}

        <section
          id="menu"
          className="section products-section"
        >

          <div className="container">

            <Reveal className="section-heading">

              <span className="section-label">
                OUR SIGNATURE COLLECTION
              </span>

              <h2>
                Koleksi Menu Melajo Cake
              </h2>

              <p>
                Temukan pilihan rasa favoritmu
                untuk setiap momen istimewa.
              </p>

            </Reveal>

            <div className="product-grid">

              {products.map((item, index) => (

                <Reveal
                  key={item.id}
                  className="product-reveal"
                  delay={index * 0.08}
                >

                  <article className="product-card">

                    <div className="product-image">

                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                      />

                      {item.id === 1 && (

                        <span className="product-badge">
                          Signature
                        </span>

                      )}

                    </div>

                    <div className="product-info">

                      <small>
                        {item.category}
                      </small>

                      <h3>
                        {item.name}
                      </h3>

                      <p>
                        {item.description}
                      </p>

                      <div className="product-bottom">

                        <strong>
                          {rupiah(item.price)}
                        </strong>

                        <button
                          type="button"
                          className="product-order"
                          onClick={() =>
                            chooseProduct(item.id)
                          }
                          aria-label={
                            `Pesan ${item.name}`
                          }
                        >

                          <ArrowUpRight size={22} />

                        </button>

                      </div>

                    </div>

                  </article>

                </Reveal>

              ))}

            </div>

          </div>

        </section>

        {/* =================================
            06. TESTIMONIALS
        ================================= */}

        <section
          id="testimoni"
          className="section testimonial-section"
        >

          <div className="container">

            <Reveal className="section-heading">

              <span className="section-label">
                CUSTOMER STORIES
              </span>

              <h2>
                Apa Kata Pelanggan?
              </h2>

              <p>
                Cerita dan pengalaman pelanggan
                bersama Melajo Cake.
              </p>

            </Reveal>

            <div className="testimonial-grid">

              {testimonials.length > 0

                ? testimonials.map((item, index) => (

                    <Reveal
                      key={index}
                      delay={index * 0.1}
                    >

                      <article className="testimonial-card">

                        <div className="testimonial-stars">

                          {Array.from({
                            length: 5,
                          }).map((_, i) => (

                            <Star
                              key={i}
                              size={18}
                              fill={
                                i < item.rating
                                  ? 'currentColor'
                                  : 'none'
                              }
                            />

                          ))}

                        </div>

                        <p>
                          “{item.message}”
                        </p>

                        <div className="testimonial-person">

                          <div className="testimonial-avatar">

                            {item.name.charAt(0)}

                          </div>

                          <div>

                            <strong>
                              {item.name}
                            </strong>

                            <small>
                              Pelanggan Melajo
                            </small>

                          </div>

                        </div>

                      </article>

                    </Reveal>

                  ))

                : (

                    <div className="testimonial-empty">

                      <MessageCircle size={30} />

                      <h3>
                        Bagikan Pengalamanmu
                      </h3>

                      <p>
                        Sudah mencoba Melajo Cake?
                        Kami senang mendengar
                        pengalamanmu.
                      </p>

                      <button
                        type="button"
                        className="btn btn-green"
                        onClick={() =>
                          openWhatsApp(
                            'Halo Melajo Cake, saya ingin memberikan ulasan.'
                          )
                        }
                      >

                        Kirim Ulasan

                        <ArrowRight size={17} />

                      </button>

                    </div>

                  )}

            </div>

          </div>

        </section>

        {/* =================================
            07. SHORT ORDER FORM
        ================================= */}

        <section
          id="pemesanan"
          className="section order-section"
        >

          <div className="container">

            <Reveal className="section-heading">

              <span className="section-label">
                MAKE YOUR ORDER
              </span>

              <h2>
                Pesan Menu Favoritmu
              </h2>

              <p>
                Isi formulir singkat dan lanjutkan
                pemesanan melalui WhatsApp.
              </p>

            </Reveal>

            <Reveal className="compact-order">

              <form
                className="compact-order-form"
                onSubmit={submitOrder}
              >

                <div className="compact-order-header">

                  <div className="compact-order-icon">

                    <ShoppingBag size={25} />

                  </div>

                  <h3>Form Pemesanan</h3>

                  <p>
                    Lengkapi informasi berikut.
                  </p>

                </div>

                <label>

                  Nama lengkap

                  <input
                    type="text"
                    name="nama"
                    placeholder="Masukkan nama kamu"
                    required
                  />

                </label>

                <label>

                  Nomor WhatsApp

                  <input
                    type="tel"
                    name="telepon"
                    placeholder="08xxxxxxxxxx"
                    inputMode="tel"
                    required
                  />

                </label>

                <label>

                  Pilih menu

                  <select
                    value={selectedProduct}
                    onChange={(event) =>
                      setSelectedProduct(
                        Number(event.target.value)
                      )
                    }
                  >

                    {products.map((item) => (

                      <option
                        key={item.id}
                        value={item.id}
                      >

                        {item.name} — {rupiah(item.price)}

                      </option>

                    ))}

                  </select>

                </label>

                <div className="form-grid">

                  <label>

                    Jumlah pesanan

                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={quantity}
                      onChange={(event) =>
                        setQuantity(
                          event.target.value === ''
                            ? ''
                            : Number(event.target.value)
                        )
                      }
                      required
                    />

                  </label>

                  <label>

                    Tanggal pesanan

                    <input
                      type="date"
                      name="tanggal"
                      min={minDate}
                      required
                    />

                  </label>

                </div>

                <label>

                  Metode pengambilan

                  <select
                    value={method}
                    onChange={(event) =>
                      setMethod(event.target.value)
                    }
                  >

                    <option>
                      Ambil sendiri
                    </option>

                    <option>
                      Pengantaran
                    </option>

                  </select>

                </label>

                {method === 'Pengantaran' && (

                  <label>

                    Alamat pengantaran

                    <textarea
                      name="alamat"
                      rows={3}
                      placeholder="Alamat lengkap"
                      required
                    />

                  </label>

                )}

                {method === 'Ambil sendiri' && (

                  <div className="compact-pickup">

                    <MapPin size={18} />

                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {ADDRESS}
                    </a>

                  </div>

                )}

                <label>

                  Catatan tambahan (opsional)

                  <textarea
                    name="catatan"
                    rows={2}
                    placeholder="Permintaan tambahan"
                  />

                </label>

                <div className="compact-total">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <div>

                    <span>
                      Estimasi Total
                    </span>

                    <strong>
                      {rupiah(total)}
                    </strong>

                    <small>
                      Belum termasuk ongkir
                    </small>

                  </div>

                </div>

                <button
                  type="submit"
                  className="btn submit-button"
                >

                  <MessageCircle size={20} />

                  Pesan melalui WhatsApp

                  <ArrowRight size={17} />

                </button>

                <div className="compact-form-note">

                  <CheckCircle size={15} />

                  Pesanan dikonfirmasi melalui WhatsApp.

                </div>

              </form>

            </Reveal>

          </div>

        </section>

        {/* =================================
            08. STORE LOCATION
        ================================= */}

        <section
          id="lokasi"
          className="section store-section"
        >

          <div className="container">

            <Reveal className="section-heading">

              <span className="section-label">
                VISIT OUR STORE
              </span>

              <h2>
                Temukan Kami Lebih Dekat
              </h2>

              <p>
                Kunjungi Melajo Cake di
                Pangkalan Kerinci.
              </p>

            </Reveal>

            <div className="store-layout">

              <Reveal className="store-information">

                <div className="store-icon">

                  <MapPin size={30} />

                </div>

                <span className="store-label">
                  OUR LOCATION
                </span>

                <h3>Melajo Cake</h3>

                <p>{ADDRESS}</p>

                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >

                  Buka Google Maps

                  <ArrowUpRight size={18} />

                </a>

              </Reveal>

              <Reveal className="store-map">

                <iframe
                  title="Peta lokasi Melajo Cake"
                  src={MAP_EMBED}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />

              </Reveal>

            </div>

          </div>

        </section>

      </main>

      {/* =================================
          09. FOOTER
      ================================= */}

      <footer id="kontak" className="footer">

        <div className="container footer-main">

          <div className="footer-brand-new">

            <img
              src={logo}
              alt="Melajo Cake"
            />

            <div>

              <h3>Melajo Cake</h3>

              <small>
                WARISAN RASA MELAYU
              </small>

            </div>

          </div>

          <div className="footer-description">

            <p>
              Menghadirkan kehangatan cita rasa
              tradisional Melayu dalam setiap sajian.
            </p>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >

              <MapPin size={17} />

              {ADDRESS}

            </a>

          </div>

          <div className="footer-socials">

            <button
              type="button"
              aria-label="Hubungi melalui WhatsApp"
              onClick={() =>
                openWhatsApp(
                  'Halo Melajo Cake, saya ingin bertanya.'
                )
              }
            >

              <MessageCircle size={22} />

            </button>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lokasi Melajo Cake"
            >

              <MapPin size={22} />

            </a>

            <a
              href="#menu"
              aria-label="Lihat foto produk"
            >

              <Camera size={22} />

            </a>

          </div>

        </div>

        <div className="container footer-bottom">

          <span>

            © {new Date().getFullYear()} Melajo Cake.
            All rights reserved.

          </span>

          <span>
            Made with love from Riau.
          </span>

        </div>

      </footer>

      {/* FLOATING WHATSAPP */}

      <button
        type="button"
        className="floating-whatsapp"
        aria-label="Hubungi Melajo Cake"
        onClick={() =>
          openWhatsApp(
            'Halo Melajo Cake, saya ingin bertanya.'
          )
        }
      >

        <MessageCircle size={27} />

      </button>

      {/* VIRTUAL HOST — JANGAN DIHAPUS */}

      <VirtualHost />

    </>
  )
}

export default App