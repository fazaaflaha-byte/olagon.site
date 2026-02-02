import { Injectable, signal, computed } from '@angular/core';

export type Language = 'en' | 'id';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  currentLang = signal<Language>('id'); // Default to ID based on request "buatkan ... bahasa indonesia" implies priority, but usually EN default. Let's make ID default as per strict adherence or EN? User asked "using ID and EN". I will stick to EN default usually, but since the prompt was in ID, maybe start ID? Let's use 'en' as default for "corporate" feel but allow toggle. Wait, user said "Use ID and EN", let's default to 'en' as it was before, easier transition.

  toggleLanguage() {
    this.currentLang.update(lang => lang === 'en' ? 'id' : 'en');
  }

  translations = computed(() => {
    const lang = this.currentLang();
    return {
      navbar: {
        about: lang === 'en' ? 'About' : 'Tentang',
        service: lang === 'en' ? 'Service' : 'Layanan',
        product: lang === 'en' ? 'Product' : 'Produk',
        fund: lang === 'en' ? 'Fund' : 'Pendanaan',
        contact: lang === 'en' ? 'Contact Us' : 'Hubungi Kami'
      },
      hero: {
        headline: lang === 'en'
          ? 'Building the Digital Infrastructure of Tomorrow.'
          : 'Membangun Infrastruktur Digital Masa Depan.',
        subheadline: lang === 'en'
          ? 'Olagon delivers high-precision digital solutions—transforming complex challenges into scalable, corporate-ready technology for modern institutions.'
          : 'Olagon menghadirkan solusi digital presisi tinggi—mengubah tantangan kompleks menjadi teknologi berskala korporasi untuk institusi modern.',
        ctaStart: lang === 'en' ? 'Start a Project' : 'Mulai Proyek',
        ctaView: lang === 'en' ? 'View Products' : 'Lihat Produk'
      },
      about: {
        tag: lang === 'en' ? 'About Olagon' : 'Tentang Olagon',
        headline: lang === 'en' ? 'Precision. Structure. Scale.' : 'Presisi. Struktur. Skala.',
        description: lang === 'en'
          ? '"Olagon is a technology company focused on developing high-precision digital solutions—ranging from software and applications to data intelligence—to support the growth of modern businesses and institutions."'
          : '"Olagon adalah perusahaan teknologi yang berfokus pada pengembangan solusi digital presisi tinggi—mulai dari perangkat lunak dan aplikasi hingga kecerdasan data—untuk mendukung pertumbuhan bisnis dan institusi modern."'
      },
      services: {
        headline: lang === 'en' ? 'Our Services' : 'Layanan Kami',
        subheadline: lang === 'en'
          ? 'Comprehensive technical capabilities designed for enterprise needs.'
          : 'Kemampuan teknis komprehensif yang dirancang untuk kebutuhan perusahaan.',
        web: {
          title: lang === 'en' ? 'Website Development' : 'Pengembangan Website',
          desc: lang === 'en'
            ? 'High-performance corporate websites and landing pages built for speed, SEO, and brand impact.'
            : 'Website korporat dan landing page berkinerja tinggi yang dibangun untuk kecepatan, SEO, dan dampak merek.'
        },
        app: {
          title: lang === 'en' ? 'Application Development' : 'Pengembangan Aplikasi',
          desc: lang === 'en'
            ? 'Robust web and mobile applications with focus on scalability and user experience.'
            : 'Aplikasi web dan mobile yang tangguh dengan fokus pada skalabilitas dan pengalaman pengguna.'
        },
        arch: {
          title: lang === 'en' ? 'Residential Architecture' : 'Desain Rumah & Arsitektur',
          desc: lang === 'en'
            ? 'Modern residential design, interior planning, and smart home integration.'
            : 'Desain hunian modern, perencanaan interior, dan integrasi rumah pintar.'
        }
      },
      products: {
        headline: lang === 'en' ? 'Digital Products' : 'Produk Digital',
        subheadline: lang === 'en'
          ? 'Our ecosystem of platforms designed for productivity, connection, and infrastructure.'
          : 'Ekosistem platform kami yang dirancang untuk produktivitas, koneksi, dan infrastruktur.',
        avender: {
          desc: lang === 'en'
            ? 'Advanced campus-level reminder and semester management system designed to boost student productivity.'
            : 'Sistem pengingat tingkat kampus dan manajemen semester canggih untuk meningkatkan produktivitas mahasiswa.'
        },
        star: {
          desc: lang === 'en'
            ? 'Campus social media platform fostering student interaction, event management, and internal networking.'
            : 'Platform media sosial kampus yang mendorong interaksi mahasiswa, manajemen acara, dan jejaring internal.'
        },
        oladata: {
          desc: lang === 'en'
            ? 'Data Insight Platform providing market analysis, consumer demand tracking, and business intelligence.'
            : 'Platform Wawasan Data yang menyediakan analisis pasar, pelacakan permintaan konsumen, dan intelijen bisnis.'
        },
        olahost: {
          desc: lang === 'en'
            ? 'Privacy-oriented self-hosting platform offering full server control for developers and businesses.'
            : 'Platform self-hosting berorientasi privasi yang menawarkan kontrol server penuh untuk pengembang dan bisnis.'
        },
        learnMore: lang === 'en' ? 'Learn more' : 'Pelajari lebih lanjut'
      },
      fund: {
        tag: lang === 'en' ? 'Seed Funding Open' : 'Pendanaan Awal Terbuka',
        headline: lang === 'en'
          ? 'Invest in the Next Generation of Digital Structure.'
          : 'Investasi pada Generasi Berikutnya dari Struktur Digital.',
        desc: lang === 'en'
          ? 'Olagon is engineered for stability and scale. We are opening our doors for strategic partners to accelerate our vision in the education and enterprise sectors.'
          : 'Olagon dirancang untuk stabilitas dan skala. Kami membuka peluang bagi mitra strategis untuk mempercepat visi kami di sektor pendidikan dan perusahaan.',
        points: {
          scalable: lang === 'en' ? 'Scalable Architecture' : 'Arsitektur Skalabel',
          edtech: lang === 'en' ? 'EdTech & Enterprise' : 'EdTech & Perusahaan',
          team: lang === 'en' ? 'High-Precision Team' : 'Tim Presisi Tinggi',
          vision: lang === 'en' ? 'Long-term Vision' : 'Visi Jangka Panjang'
        },
        cta: lang === 'en' ? 'Download Pitch Deck' : 'Unduh Pitch Deck',
        card: {
          round: lang === 'en' ? 'Investment Round' : 'Putaran Investasi',
          status: lang === 'en' ? 'Status' : 'Status',
          open: lang === 'en' ? 'OPEN' : 'BUKA'
        }
      },
      contact: {
        headline: lang === 'en' ? 'Start a Conversation' : 'Mulai Percakapan',
        subheadline: lang === 'en' ? 'Ready to build something great? Get in touch with us.' : 'Siap membangun sesuatu yang hebat? Hubungi kami.',
        name: lang === 'en' ? 'Name' : 'Nama',
        email: lang === 'en' ? 'Email' : 'Email',
        company: lang === 'en' ? 'Company' : 'Perusahaan',
        message: lang === 'en' ? 'Message' : 'Pesan',
        send: lang === 'en' ? 'Send Message' : 'Kirim Pesan',
        footer: lang === 'en' ? '&copy; 2026 Olagon. All rights reserved.' : '&copy; 2026 Olagon. Hak cipta dilindungi undang-undang.'
      }
    };
  });
}
