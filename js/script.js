/* ==========================================================================
   FHARA DIVA — DIGITAL CV & EDITORIAL PORTFOLIO
   7 Sections + 7 Interactive Features (Motion + Lenis Smooth Scroll)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  const { animate, inView, hover, press, spring } = window.Motion || {};

  /* ------------------------------------------------------------------------
     FITUR INTERAKTIF 6: LENIS INERTIA SMOOTH SCROLLING
     ------------------------------------------------------------------------ */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(targetEl, { offset: -92 });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     FITUR INTERAKTIF 7: MOTION SPRING PHYSICS & SCROLL ANIMATIONS
     ------------------------------------------------------------------------ */
  if (animate && spring) {
    animate(
      '.hero-masthead',
      { opacity: [0, 1], y: [-28, 0] },
      { duration: 0.85, easing: [0.22, 1, 0.36, 1] }
    );

    animate(
      '#heroCutout',
      { opacity: [0, 1], y: [32, 0], scale: [0.96, 1] },
      { duration: 0.9, delay: 0.12, easing: [0.22, 1, 0.36, 1] }
    );

    animate(
      '#heroProfileImg',
      { y: [-6, 6] },
      {
        duration: 2.8,
        delay: 1.0,
        repeat: Infinity,
        direction: 'alternate',
        easing: 'ease-in-out',
      }
    );

    animate(
      '#stickerRight',
      { y: [5, -4], rotate: [5, 3] },
      {
        duration: 2.6,
        repeat: Infinity,
        direction: 'alternate',
        easing: 'ease-in-out'
      }
    );

    if (hover && press) {
      hover('.motion-btn', (el) => {
        animate(
          el,
          { y: -3, scale: 1.03 },
          { easing: spring({ stiffness: 420, damping: 22 }) }
        );
        return () =>
          animate(
            el,
            { y: 0, scale: 1 },
            { easing: spring({ stiffness: 420, damping: 25 }) }
          );
      });

      press('.motion-btn', (el) => {
        animate(
          el,
          { scale: 0.96 },
          { easing: spring({ stiffness: 500, damping: 28 }) }
        );
        return () =>
          animate(
            el,
            { scale: 1.03 },
            { easing: spring({ stiffness: 500, damping: 25 }) }
          );
      });

      hover('.motion-spring-icon', (el) => {
        animate(
          el,
          { y: -5, scale: 1.12, rotate: 4 },
          { easing: spring({ stiffness: 450, damping: 18 }) }
        );
        return () =>
          animate(
            el,
            { y: 0, scale: 1, rotate: 0 },
            { easing: spring({ stiffness: 450, damping: 22 }) }
          );
      });

      press('.motion-spring-icon', (el) => {
        animate(
          el,
          { scale: 0.9 },
          { easing: spring({ stiffness: 550, damping: 25 }) }
        );
        return () =>
          animate(
            el,
            { scale: 1.05 },
            { easing: spring({ stiffness: 500, damping: 22 }) }
          );
      });

      hover('.motion-card-tap', (el) => {
        animate(
          el,
          { y: -4, scale: 1.01 },
          { easing: spring({ stiffness: 360, damping: 24 }) }
        );
        return () =>
          animate(
            el,
            { y: 0, scale: 1 },
            { easing: spring({ stiffness: 360, damping: 26 }) }
          );
      });

      press('.motion-card-tap', (el) => {
        animate(
          el,
          { scale: 0.985 },
          { easing: spring({ stiffness: 450, damping: 28 }) }
        );
        return () =>
          animate(
            el,
            { scale: 1 },
            { easing: spring({ stiffness: 450, damping: 25 }) }
          );
      });

      hover('#polaroidStack', (el) => {
        const front = el.querySelector('.polaroid-front');
        if (front) {
          animate(
            front,
            { rotate: 0, scale: 1.03 },
            { easing: spring({ stiffness: 320, damping: 22 }) }
          );
        }
        return () => {
          if (front) {
            animate(
              front,
              { rotate: -3, scale: 1 },
              { easing: spring({ stiffness: 320, damping: 24 }) }
            );
          }
        };
      });
    }

    if (inView) {
      document.querySelectorAll('.motion-reveal').forEach((el) => {
        el.style.opacity = '0';
      });

      inView(
        '.motion-reveal',
        ({ target }) => {
          animate(
            target,
            { opacity: [0, 1], y: [26, 0] },
            { duration: 0.72, easing: [0.22, 1, 0.36, 1] }
          );
        },
        { amount: 0.14 }
      );

      inView(
        '#skillBarList',
        () => {
          document.querySelectorAll('.progress-fill').forEach((bar, idx) => {
            const targetWidth = bar.getAttribute('data-progress');
            animate(
              bar,
              { width: ['0%', `${targetWidth}%`] },
              {
                duration: 1.05,
                delay: idx * 0.1,
                easing: [0.22, 1, 0.36, 1]
              }
            );
          });
        },
        { amount: 0.25 }
      );
    }
  }

  /* ------------------------------------------------------------------------
     SMART LOCAL IMAGE PATH FALLBACK
     ------------------------------------------------------------------------ */
  const heroImg = document.getElementById('heroProfileImg');
  const polaroidImg = document.getElementById('polaroidProfileImg');

  if (heroImg) {
    heroImg.addEventListener('error', function handleHeroErr() {
      if (!this.dataset.triedRoot) {
        this.dataset.triedRoot = 'true';
        this.src = 'Foto3.png';
      }
    });
  }

  if (polaroidImg) {
    polaroidImg.addEventListener('error', function handlePolErr() {
      if (!this.dataset.triedRoot) {
        this.dataset.triedRoot = 'true';
        this.src = 'fotoprofil.png';
      }
    });
  }

  /* ------------------------------------------------------------------------
     FITUR INTERAKTIF 1: DARK / LIGHT THEME TOGGLE
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem('fhara-cv-theme') || 'light';

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('fhara-cv-theme', theme);
    themeToggle.innerHTML =
      theme === 'dark'
        ? '<i data-lucide="sun" size="18"></i>'
        : '<i data-lucide="moon" size="18"></i>';
    if (window.lucide) lucide.createIcons();
  }

  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const nextTheme =
      htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
    if (animate) {
      animate(
        themeToggle,
        { rotate: [0, 360] },
        { duration: 0.55, easing: [0.22, 1, 0.36, 1] }
      );
    }
  });

  /* ------------------------------------------------------------------------
     NAVBAR SCROLLSPY & MOBILE MENU
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');
  const backToTopBtn = document.getElementById('backToTop');

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  function onScrollHandler() {
    const scrollY = window.scrollY;

    if (scrollY > 36) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 450) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }

    let currentSectionId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 150;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navItems.forEach((item) => {
      item.classList.remove('active');
      const href = item.getAttribute('href').replace('#', '');
      if (href === currentSectionId) {
        item.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScrollHandler, { passive: true });
  onScrollHandler();

  backToTopBtn.addEventListener('click', () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* ------------------------------------------------------------------------
     FITUR INTERAKTIF 2: EXPERIENCE & ACHIEVEMENT TAB SWITCHER
     ------------------------------------------------------------------------ */
  const expTabBtns = document.querySelectorAll('.exp-tab-btn');
  const expCards = document.querySelectorAll('.exp-card');

  expTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      expTabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const tab = btn.getAttribute('data-exp-tab');
      const visibleExp = [];

      expCards.forEach((card) => {
        const type = card.getAttribute('data-exp-type');
        if (tab === 'all' || type === tab) {
          card.classList.remove('hidden');
          visibleExp.push(card);
        } else {
          card.classList.add('hidden');
        }
      });

      if (animate) {
        visibleExp.forEach((card, i) => {
          animate(
            card,
            { opacity: [0, 1], y: [16, 0] },
            { duration: 0.4, delay: i * 0.05, easing: [0.22, 1, 0.36, 1] }
          );
        });
      }
    });
  });

  /* ------------------------------------------------------------------------
     FITUR INTERAKTIF 3: PORTFOLIO & CERTIFICATES FILTER
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      const visibleCards = [];

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          visibleCards.push(card);
        } else {
          card.classList.add('hidden');
        }
      });

      if (animate) {
        visibleCards.forEach((card, index) => {
          animate(
            card,
            { opacity: [0, 1], y: [18, 0], scale: [0.97, 1] },
            {
              duration: 0.42,
              delay: index * 0.05,
              easing: [0.22, 1, 0.36, 1]
            }
          );
        });
      }
    });
  });

  /* ------------------------------------------------------------------------
     FITUR INTERAKTIF 4: UNIFIED DETAIL MODAL POPUP
     ------------------------------------------------------------------------ */
  const detailDatabase = {
    exp_kp: {
      category: 'Kerja Praktik (30 Hari) • 2026',
      title: 'PT Telekomunikasi Internet Indonesia Cabang Meulaboh',
      image: 'assets/images/kp-telnet.jpg',
      overview:
        'Melaksanakan Kerja Praktik selama 30 hari pada divisi Human Capital & General Affairs (HC & GA) di PT Telekomunikasi Internet Indonesia Cabang Meulaboh dengan fokus merancang prototipe antarmuka web (OneHCGA) menggunakan pendekatan Task-Centered System Design.',
      features: [
        'Melakukan wawancara kebutuhan operasional bersama Supervisor HC & GA dan Web Developer perusahaan.',
        'Memetakan alur kerja pengguna antara Supervisor HC & GA dan Staff HC & GA menggunakan Draw.io.',
        'Merancang prototipe UI interaktif berbasis web di Figma serta menyusun laporan resmi seminar Kerja Praktik.'
      ],
      tags: ['Kerja Praktik', 'Figma', 'Draw.io', 'TCSD', 'Meulaboh']
    },
    exp_kkn: {
      category: 'Kuliah Kerja Nyata (KKN) • 2026',
      title: 'Desa Panton Krueng, Kec. Panga — Kabupaten Aceh Jaya',
      image: 'assets/images/kkn-panton.jpg',
      overview:
        'Berperan aktif dalam kelompok Kuliah Kerja Nyata (KKN) Reguler di Desa Panton Krueng, Kecamatan Panga, Kabupaten Aceh Jaya dengan fokus pemberdayaan produk olahan pertanian lokal dan UMKM.',
      features: [
        'Merancang identitas merek (branding) dan desain kemasan produk olahan kacang lokal (kacang asin & rempeyek kacang).',
        'Membantu pelaku UMKM menyusun perhitungan Harga Pokok Produksi (HPP) dan pencatatan keuangan usaha.',
        'Menyusun draf website profil desa serta mendokumentasikan kegiatan pengabdian masyarakat.'
      ],
      tags: ['KKN Reguler', 'Branding UMKM', 'HPP', 'Aceh Jaya']
    },
    exp_himatif: {
      category: 'Organisasi Mahasiswa • 2025',
      title: 'Divisi Dana dan Usaha — HIMATIF Universitas Teuku Umar',
      image: 'assets/images/himatif.jpg',
      overview:
        'Menjabat sebagai Anggota Divisi Dana dan Usaha pada kepengurusan Himpunan Mahasiswa Teknologi Informasi (HIMATIF) Periode 2025.',
      features: [
        'Merencanakan dan mengelola program kewirausahaan untuk mendukung pendanaan kegiatan himpunan.',
        'Berkoordinasi dengan panitia acara dalam penyediaan kebutuhan logistik dan promosi produk.'
      ],
      tags: ['HIMATIF', 'Kepengurusan 2025', 'Dana & Usaha']
    },
    award_malaysia: {
      category: 'Finalis Tingkat Internasional • 2026',
      title: 'Finalis Kompetisi Esai Tingkat Internasional (Malaysia)',
      image: 'assets/images/award-malaysia.jpg',
      overview:
        'Terpilih sebagai finalis dalam kompetisi karya tulis esai mahasiswa di Malaysia dengan gagasan teknologi edukasi inklusif.',
      features: [
        'Menyusun naskah esai ilmiah dan konsep purwarupa aplikasi pembelajaran inklusif.',
        'Lolos seleksi tahap awal hingga babak finalis tingkat internasional.'
      ],
      tags: ['Finalis', 'Essay Competition', 'Malaysia', '2026']
    },
    award_isat: {
      category: 'Prestasi Tingkat Regional • 2022',
      title: 'Juara 1 Kompetisi Matematika & Industrial Contest ISAT XI',
      image: 'assets/images/award-isat.jpg',
      overview:
        'Meraih peringkat pertama pada perlombaan bidang matematika & industrial contest tingkat MAN regional Meulaboh ISAT XI tahun 2022.',
      features: [
        'Penyelenggara: ISAT XI Regional Meulaboh (2022).',
        'Pencapaian: Juara 1 kategori lomba tingkat MAN regional.'
      ],
      tags: ['Juara 1', 'Matematika', 'ISAT XI', 'Regional Meulaboh']
    },
    award_ofika: {
      category: 'Olimpiade Sains • 2021',
      title: 'Juara 1 Olimpiade Fisika dan Matematika (OFIKA) CRANE 5th',
      image: 'assets/images/award-ofika.jpg',
      overview:
        'Meraih Juara 1 Olimpiade Fisika dan Matematika (OFIKA) pada ajang kompetisi akademik CRANE 5th tahun 2021.',
      features: [
        'Kompetisi: CRANE 5th — Olimpiade Fisika dan Matematika (OFIKA).',
        'Pencapaian: Juara 1 (2021).'
      ],
      tags: ['Juara 1', 'OFIKA', 'CRANE 5th', '2021']
    },
    hris: {
      category: 'UI/UX Design • Kerja Praktik (2026)',
      title: 'Desain UI Sistem HC & GA (OneHCGA) — PT Telnet Indonesia',
      image: 'assets/images/project-onehcga.jpg',
      overview:
        'Perancangan prototipe antarmuka pengguna (UI) berbasis web untuk sistem informasi internal divisi Human Capital & General Affairs pada PT Telekomunikasi Internet Indonesia Cabang Meulaboh menggunakan metode Task-Centered System Design (TCSD).',
      features: [
        'Pemetaan alur kerja pengguna (user flow) untuk peran Supervisor HC & GA serta Staff HC & GA menggunakan Draw.io.',
        'Perancangan antarmuka modul Human Capital dan General Affairs di Figma.',
        'Pemisahan area kerja berbasis hak akses login pengguna serta penyusunan design system yang konsisten.'
      ],
      tags: ['Figma', 'Draw.io', 'TCSD', 'UI/UX Design']
    },
    kopikas: {
      category: 'Android Mobile App • Point of Sale',
      title: 'KopiKas — Aplikasi Kasir Kedai Kopi',
      image: 'assets/images/project-kopikas.jpg',
      overview:
        'Aplikasi Point of Sale (POS) Android untuk membantu operasional kasir kedai kopi dalam mencatat transaksi harian, mengelola daftar menu, serta merekap pesanan.',
      features: [
        'Antarmuka modern berbasis Kotlin dan Jetpack Compose yang cepat dan responsif.',
        'Penyimpanan lokal dengan Room Database dan sinkronisasi data menu via Retrofit.',
        'Perhitungan total pembayaran otomatis beserta pencatatan riwayat transaksi.'
      ],
      tags: ['Kotlin', 'Jetpack Compose', 'Room Database', 'Retrofit']
    },
    digitalcv: {
      category: 'Web Development • Responsive Portfolio',
      title: 'Personal Interactive Digital CV & Portfolio',
      image: 'assets/images/project-digitalcv.jpg',
      overview:
        'Website portofolio dan CV digital pribadi 7 bagian dengan estetika editorial modern, animasi Motion, dan smooth scroll Lenis.',
      features: [
        'Struktur lengkap 7 bagian (Home, About Me, Education, Skills, Experience & Achievement, Portfolio, Contact Me).',
        '7 fitur interaktif termasuk Dark/Light Mode, Filter Kategori, Tab Switcher, Detail Modal, dan Form Tervalidasi.'
      ],
      tags: ['HTML5', 'CSS3', 'Motion JS', 'Lenis Scroll']
    },
    cert_sql_ai: {
      category: 'Certificate of Completion • DQLab',
      title: 'Guide to Learn SQL with AI at DQLab',
      image: 'assets/images/cert-sql-ai.jpg',
      overview:
        'Sertifikat kelulusan resmi dari DQLab berkolaborasi dengan Xeratic dan Universitas Multimedia Nusantara (UMN), diterbitkan pada 08 Januari 2025 dengan ID Kredensial #DQLABAI003WDMWOV.',
      features: [
        'Penerbit: DQLab × Xeratic × Universitas Multimedia Nusantara (UMN)',
        'Nomor Kredensial: #DQLABAI003WDMWOV',
        'Tanggal Terbit: 08 Januari 2025'
      ],
      tags: ['DQLab', 'SQL', '#DQLABAI003WDMWOV']
    },
    cert_python: {
      category: 'Certificate of Completion • DQLab',
      title: 'Python Fundamental for Data Science',
      image: 'assets/images/cert-python.jpg',
      overview:
        'Sertifikat kelulusan resmi dari DQLab berkolaborasi dengan Xeratic dan Universitas Multimedia Nusantara (UMN), diterbitkan pada 22 Maret 2024 dengan ID Kredensial #DQLABINTP1HLMSWS.',
      features: [
        'Penerbit: DQLab × Xeratic × Universitas Multimedia Nusantara (UMN)',
        'Nomor Kredensial: #DQLABINTP1HLMSWS',
        'Tanggal Terbit: 22 Maret 2024'
      ],
      tags: ['DQLab', 'Python', '#DQLABINTP1HLMSWS']
    },
    cert_r_fund: {
      category: 'Certificate of Completion • DQLab',
      title: 'R Fundamental for Data Science',
      image: 'assets/images/cert-r-fund.jpg',
      overview:
        'Sertifikat kelulusan resmi dari DQLab berkolaborasi dengan Xeratic dan Universitas Multimedia Nusantara (UMN), diterbitkan pada 21 Maret 2024 dengan ID Kredensial #DQLABINTR1NJHFTO.',
      features: [
        'Penerbit: DQLab × Xeratic × Universitas Multimedia Nusantara (UMN)',
        'Nomor Kredensial: #DQLABINTR1NJHFTO',
        'Tanggal Terbit: 21 Maret 2024'
      ],
      tags: ['DQLab', 'R Programming', '#DQLABINTR1NJHFTO']
    },
    cert_intro_r: {
      category: 'Certificate of Completion • DQLab',
      title: 'Introduction to Data Science with R',
      image: 'assets/images/cert-intro-r.jpg',
      overview:
        'Sertifikat kelulusan resmi dari DQLab berkolaborasi dengan Xeratic dan Universitas Multimedia Nusantara (UMN), diterbitkan pada 20 Maret 2024 dengan ID Kredensial #DQLABBGINRVARLFF.',
      features: [
        'Penerbit: DQLab × Xeratic × Universitas Multimedia Nusantara (UMN)',
        'Nomor Kredensial: #DQLABBGINRVARLFF',
        'Tanggal Terbit: 20 Maret 2024'
      ],
      tags: ['DQLab', 'Data Science', '#DQLABBGINRVARLFF']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalBox = document.getElementById('modalBox');
  const modalClose = document.getElementById('modalClose');
  const modalActionBtn = document.getElementById('modalActionBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalImage = document.getElementById('modalImage');
  const modalOverview = document.getElementById('modalOverview');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalTags = document.getElementById('modalTags');

  function openDetailModal(key) {
    const data = detailDatabase[key];
    if (!data) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;

    if (data.image && modalImage) {
      modalImage.style.display = 'block';
      modalImage.src = data.image;
      modalImage.onerror = () => {
        modalImage.style.display = 'none';
      };
    } else if (modalImage) {
      modalImage.style.display = 'none';
    }

    modalFeatures.innerHTML = data.features
      .map((item) => `<li>${item}</li>`)
      .join('');

    modalTags.innerHTML = data.tags
      .map((tag) => `<span class="tech-tag">${tag}</span>`)
      .join('');

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();

    if (animate && spring && modalBox) {
      animate(
        modalBox,
        { opacity: [0, 1], scale: [0.92, 1], y: [20, 0] },
        { easing: spring({ stiffness: 380, damping: 26 }) }
      );
    }
  }

  function closeDetailModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  }

  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-project');
      openDetailModal(key);
    });
  });

  document.querySelectorAll('.interactive-card-item').forEach((item) => {
    item.addEventListener('click', () => {
      const key = item.getAttribute('data-detail');
      openDetailModal(key);
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const key = item.getAttribute('data-detail');
        openDetailModal(key);
      }
    });
  });

  modalClose.addEventListener('click', closeDetailModal);
  modalActionBtn.addEventListener('click', closeDetailModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeDetailModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeDetailModal();
    }
  });

  /* ------------------------------------------------------------------------
     FITUR INTERAKTIF 5: VALIDATED CONTACT FORM + DIRECT WHATSAPP SEND
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const senderName = document.getElementById('senderName');
  const senderEmail = document.getElementById('senderEmail');
  const senderMessage = document.getElementById('senderMessage');
  const formFeedback = document.getElementById('formFeedback');
  const feedbackText = document.getElementById('feedbackText');
  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');

  function setGroupError(groupId, isError) {
    const group = document.getElementById(groupId);
    if (isError) {
      group.classList.add('error');
    } else {
      group.classList.remove('error');
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateInputs() {
    const nameVal = senderName.value.trim();
    const emailVal = senderEmail.value.trim();
    const msgVal = senderMessage.value.trim();

    const nameErr = nameVal.length < 3;
    const emailErr = !isValidEmail(emailVal);
    const msgErr = msgVal.length < 10;

    setGroupError('groupName', nameErr);
    setGroupError('groupEmail', emailErr);
    setGroupError('groupMessage', msgErr);

    return !nameErr && !emailErr && !msgErr;
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateInputs()) {
      formFeedback.classList.remove('success');
      return;
    }

    const nameVal = senderName.value.trim();
    const emailVal = senderEmail.value.trim();

    feedbackText.textContent = `Terima kasih, ${nameVal}! Pesan Anda telah diterima dan akan segera saya balas melalui ${emailVal}.`;
    formFeedback.classList.add('success');
    if (animate && spring) {
      animate(
        formFeedback,
        { opacity: [0, 1], y: [10, 0] },
        { easing: spring({ stiffness: 360, damping: 24 }) }
      );
    }
    if (window.lucide) lucide.createIcons();
    contactForm.reset();
  });

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
      if (!validateInputs()) return;
      const nameVal = senderName.value.trim();
      const emailVal = senderEmail.value.trim();
      const msgVal = senderMessage.value.trim();
      const text = encodeURIComponent(
        `Halo Fhara Diva, saya ${nameVal} (${emailVal}).\n\n${msgVal}`
      );
      window.open(`https://wa.me/6285206109530?text=${text}`, '_blank');
    });
  }
});