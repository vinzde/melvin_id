/* =========================================================
   CENTRAL CONFIGURATION FOR MELVIN PORTAL
   ========================================================= */
const MELVIN_CONFIG = {
  name: "Melvin",

  // 1. GANTI LINK FILE MUSIK (.mp3 / .ogg) & VOLUME DI BAWAH INI
  musicUrl: "https://files.catbox.moe/uy4hbt.m4a",
  musicTitle: "Bye by Ariana Grande",
  musicVolume: 0.45,

  // 2. GANTI URL LOGO PROFIL UTAMA DI BAWAH INI
  logoUrl: "https://files.catbox.moe/t5tdxg.jpg",
  fallbackText: "M",

  // Pengaturan jumlah gelembung mengambang di latar belakang
  bubbleCount: 22,

  // 2B. KONFIGURASI API MEDIA DOWNLOADER (Bisa diganti ke API pribadimu kapan saja)
  downloader: {
    tikwmEndpoint: "https://www.tikwm.com/api/",
    cobaltEndpoints: [
      "https://api.cobalt.tools/",
      "https://co.wuk.sh/"
    ]
  },

  tagline: "Web Engineering • Bot Automation • Cloud & Panel",
  description: `
    Halo, selamat datang di portal resmi <strong>Melvin</strong> — penyedia solusi infrastruktur digital dan pengembangan layanan online yang dirancang untuk mempercepat kebutuhan personal, komunitas, maupun bisnis Anda. Kami melayani <strong>Pembuatan Website Custom</strong> (Company Profile, Toko Online, Landing Page, Sistem Web), <strong>Pengembangan &amp; Sewa Bot Otomasi</strong> (WhatsApp, Telegram, Discord), <strong>Panel Pterodactyl</strong> berkecepatan tinggi, hingga penyediaan <strong>Cloud VPS</strong>, <strong>Domain &amp; SSL</strong>, serta <strong>Optimasi Keamanan Server</strong> dengan dukungan teknis responsif dan bergaransi penuh.
  `,

  // 3. GANTI NOMOR WHATSAPP ADMIN DI SINI (Awali dengan 62 tanpa tanda +)
  whatsappNumber: "17823042200",

  // 4. GANTI GAMBAR & DETAIL QRIS KAMU DI SINI
  qris: {
    merchantName: "MELVIN DIGITAL SERVICES",
    nmid: "NMID: ID1026998811223 • A01",
    imageUrl: "https://files.catbox.moe/ju4dkh.jpg"
  },

  // 5. GANTI NOMOR E-WALLET & REKENING BANK DI SINI
  wallets: [
    { provider: "DANA / GoPay / OVO", number: "081919655663", raw: "081919655663", owner: "a.n. Melvin" },
    { provider: "Bank BCA", number: "8467-156-351", raw: "8467156351", owner: "a.n. Melvin" },
    { provider: "SeaBank", number: "9012-8841-0029", raw: "901288410029", owner: "a.n. Melvin" }
  ],

  // 6. GANTI LINK TELEGRAM, INSTAGRAM, TIKTOK, DISCORD, YOUTUBE, X DI SINI
  socials: [
    { name: "WhatsApp CS", handle: "+1 (782) 304 2200", url: "https://wa.me/17823042200", icon: "whatsapp" },
    { name: "Telegram", handle: "@melvinnnnotdev", url: "https://t.me/melvinnnnotdev", icon: "telegram" },
    { name: "Channel Tele", handle: "@melvinofficiall", url: "https://t.me/melvinofficiall", icon: "channel" },
    { name: "Instagram", handle: "@melvinnidd", url: "https://www.instagram.com/melvinnidd?hvrq=MXRiY3h3YWJhb2E3MA==", icon: "instagram" },
    { name: "TikTok", handle: "@mel__vinn", url: "https://tiktok.com/@mel__vinn", icon: "tiktok" },
    { name: "Discord", handle: "Melvin_Community", url: "https://discord.gg/935aWeCsx", icon: "discord" },
    { name: "YouTube", handle: "Melvin Official", url: "https://www.youtube.com/@melvinnofficialll", icon: "youtube" },
    { name: "X (Twitter)", handle: "@melvinnnnn6", url: "https://x.com/melvinnnnn6", icon: "twitter" },
    { name: "Channel WhatsApp", handle: "Komunitas & Info", url: "https://whatsapp.com/channel/0029Vb79aOEKwqSaPv5TkV44", icon: "channel" }
  ],

  verifiedEntities: [
    "081919655663",
    "6281919655663",
    "17823042200",
    "884012994410",
    "901288410029",
    "901003833601",
    "8467156351",
    "@melvinofficiall",
    "@melvinnnnotdev",
    "@melvinnidd",
    "@melvin_community",
    "@mel__vinn",
    "@melvinnnnn6",
    "melvin"
  ],

  sampleInvoices: {
    "MLV-8821": { service: "Website Company Profile + Domain .COM", status: "SELESAI & AKTIF", note: "SSL aktif, kredensial admin telah dikirim ke WhatsApp pemesan." },
    "MLV-9045": { service: "Cloud VPS KVM 4GB RAM / 2 vCPU SG", status: "AKTIF", note: "Server berjalan normal, proteksi DDoS aktif." },
    "MLV-7710": { service: "Bot WhatsApp Auto-Order & Payment Gateway", status: "PROSES DEPLOY", note: "Sedang tahap integrasi webhook QRIS (Estimasi 30 menit)." }
  },

  services: [
    { category: "web", tag: "WEB DEV", title: "Jasa Pembuatan Website Custom", price: "Mulai Rp 150K", desc: "Pembuatan web landing page, portofolio, toko online, top-up game, hingga sistem informasi modern responsif." },
    {
      category: "server",
      tag: "RESELLER PANEL",
      title: "untuk jualan panel hosting sendiri",
      price: "mulai dari 25k",
      desc: "Dapatkan akses reseller panel untuk menjual layanan hosting kembali. Cocok untuk membangun bisnis hosting sendiri dengan mudah dan praktis."
    },
    {
      category: "server",
      tag: "ADMIN PANEL",
      title: "untuk jualan reseller panel & panel",
      price: "mulai dari 35k",
      desc: "Nikmati akses Admin Panel untuk mengelola server dan layanan hosting dengan lebih fleksibel dan efisien."
    },
    {
      category: "server",
      tag: "OWNER PANEL",
      title: "akses kontrol pengelolaan hosting",
      price: "mulai dari 50k",
      desc: "Akses Owner Panel dengan kontrol pengelolaan hosting yang lebih luas. Cocok untuk kebutuhan pengelolaan bisnis hosting."
    },
    {
      category: "jasa",
      tag: "INSTALL PANEL",
      title: "jasa pemasangan panel hosting",
      price: "mulai dari 30k",
      desc: "Tidak ingin repot melakukan instalasi? Kami siap membantu pemasangan panel hosting hingga siap digunakan."
    },
    {
      category: "jasa",
      tag: "INSTALL WINGS",
      title: "jasa konfigurasi wings pterodactyl",
      price: "mulai dari 20k",
      desc: "Layanan instalasi Wings untuk menghubungkan server dengan panel Pterodactyl agar server dapat berjalan dengan baik."
    },
    {
      category: "jasa",
      tag: "SETUP VPS",
      title: "jasa konfigurasi virtual private server",
      price: "mulai dari 25k",
      desc: "Butuh VPS siap pakai? Kami membantu konfigurasi awal VPS sesuai kebutuhan proyek dan layanan kamu."
    },
    {
      category: "jasa",
      tag: "PEMBUATAN WEBSITE",
      title: "jasa pembuatan website modern",
      price: "mulai dari 50k",
      desc: "Wujudkan website impianmu dengan desain modern, responsif, dan tampilan profesional sesuai kebutuhan."
    },
    {
      category: "jasa",
      tag: "BOT WHATSAPP",
      title: "jasa pembuatan bot whatsapp custom",
      price: "mulai dari 75k",
      desc: "Bangun bot WhatsApp dengan fitur sesuai kebutuhan. Membantu otomatisasi pesan dan mempermudah pengelolaan aktivitas."
    },
    {
      category: "server",
      tag: "BACKUP SERVER",
      title: "layanan pencadangan data server",
      price: "mulai dari 10k",
      desc: "Lindungi data penting server dengan layanan backup untuk membantu menjaga keamanan dan ketersediaan data."
    },
    {
      category: "domain",
      tag: "DOMAIN & SSL",
      title: "jasa setup domain dan ssl website",
      price: "mulai dari 15k",
      desc: "Hubungkan domain ke server dan aktifkan SSL agar website dapat diakses dengan koneksi HTTPS yang lebih aman."
    },
    { category: "web", tag: "BOT AUTO", title: "Pembuatan & Sewa Bot WA / Tele / DC", price: "Mulai Rp 35K", desc: "Bot WhatsApp, Telegram, & Discord untuk auto-order, manajemen grup, notifikasi payment, dan integrasi API." },
    { category: "server", tag: "PTERODACTYL", title: "Panel Bot & Game Server", price: "Mulai Rp 10K", desc: "Panel Pterodactyl dengan prosesor kencang, penyimpanan NVMe SSD, uptime tinggi, dan anti-delay 24 jam." },
    { category: "server", tag: "CLOUD VPS", title: "Cloud VPS Linux & Windows", price: "Mulai Rp 45K", desc: "VPS KVM full root access lokasi Singapura, Indonesia, & US cocok untuk hosting aplikasi, bot, maupun tunnel." },
    {
      category: "server",
      tag: "RDP HOSTING",
      title: "remote desktop server",
      price: "mulai dari 40k",
      desc: "Nikmati layanan Remote Desktop untuk kebutuhan pekerjaan dan pengelolaan aplikasi secara praktis."
    },
    {
      category: "jasa",
      tag: "INSTALL DOCKER",
      title: "jasa pemasangan docker server",
      price: "mulai dari 25k",
      desc: "Layanan instalasi Docker untuk mempermudah pengelolaan aplikasi menggunakan teknologi container."
    },
    {
      category: "jasa",
      tag: "INSTALL NGINX",
      title: "jasa konfigurasi nginx web server",
      price: "mulai dari 20k",
      desc: "Pemasangan dan konfigurasi Nginx untuk membantu menjalankan website dan aplikasi pada server."
    },
    {
      category: "jasa",
      tag: "INSTALL MYSQL",
      title: "jasa setup database mysql",
      price: "mulai dari 20k",
      desc: "Layanan instalasi dan konfigurasi database MySQL untuk mendukung kebutuhan aplikasi dan website."
    },
    {
      category: "jasa",
      tag: "INSTALL PHP",
      title: "jasa konfigurasi php server",
      price: "mulai dari 15k",
      desc: "Pemasangan PHP dan konfigurasi pendukung agar server siap menjalankan aplikasi berbasis PHP."
    },
    {
      category: "jasa",
      tag: "INSTALL LARAVEL",
      title: "jasa deployment laravel",
      price: "mulai dari 35k",
      desc: "Bantu deploy aplikasi Laravel ke server agar proyek website kamu dapat diakses secara online."
    },
    {
      category: "jasa",
      tag: "DEPLOY WEBSITE",
      title: "jasa upload website ke hosting",
      price: "mulai dari 20k",
      desc: "Kami membantu mengunggah dan mengatur file website ke hosting hingga dapat diakses secara online."
    },
    {
      category: "jasa",
      tag: "MIGRASI SERVER",
      title: "jasa pemindahan data server",
      price: "mulai dari 35k",
      desc: "Pindahkan data dan konfigurasi server ke lingkungan baru dengan proses yang terencana."
    },
    {
      category: "jasa",
      tag: "OPTIMASI SERVER",
      title: "jasa optimasi performa server",
      price: "mulai dari 30k",
      desc: "Optimalkan konfigurasi server untuk membantu meningkatkan efisiensi dan kestabilan layanan."
    },
    {
      category: "jasa",
      tag: "SETUP DATABASE",
      title: "jasa pembuatan database",
      price: "mulai dari 15k",
      desc: "Layanan pembuatan dan konfigurasi database untuk mendukung kebutuhan aplikasi maupun website."
    },
    {
      category: "jasa",
      tag: "FIX ERROR SERVER",
      title: "jasa perbaikan masalah server",
      price: "mulai dari 25k",
      desc: "Bantu identifikasi dan penanganan kendala konfigurasi server agar layanan dapat kembali berjalan normal."
    },
    {
      category: "jasa",
      tag: "SETUP SUBDOMAIN",
      title: "jasa konfigurasi subdomain",
      price: "mulai dari 10k",
      desc: "Buat dan hubungkan subdomain untuk memisahkan halaman, layanan, atau aplikasi website kamu."
    },
    {
      category: "jasa",
      tag: "SETUP FIREWALL",
      title: "jasa konfigurasi firewall server",
      price: "mulai dari 25k",
      desc: "Konfigurasi firewall untuk membantu mengatur akses jaringan dan meningkatkan perlindungan server."
    },
    {
      category: "jasa",
      tag: "SETUP CRON JOB",
      title: "jasa konfigurasi tugas otomatis server",
      price: "mulai dari 15k",
      desc: "Atur tugas otomatis pada server untuk membantu menjalankan proses terjadwal dengan lebih praktis."
    },
    {
      category: "jasa",
      tag: "CUSTOM EGG",
      title: "jasa pembuatan egg custom",
      price: "mulai dari 35k",
      desc: "Buat Egg custom sesuai kebutuhan aplikasi agar proses deployment server menjadi lebih fleksibel."
    },
    {
      category: "jasa",
      tag: "CUSTOM THEME",
      title: "jasa desain tampilan panel",
      price: "mulai dari 50k",
      desc: "Percantik tampilan panel hosting dengan desain modern dan penyesuaian visual sesuai keinginan."
    },
    {
      category: "jasa",
      tag: "MONITORING SERVER",
      title: "layanan pemantauan server",
      price: "mulai dari 25k",
      desc: "Pantau kondisi server untuk membantu mengetahui penggunaan resource dan menjaga kestabilan layanan."
    },
    {
      category: "domain",
      tag: "DOMAIN .COM",
      title: "registrasi domain dot com",
      price: "mulai dari 150k",
      desc: "Miliki domain .com profesional untuk membangun identitas website dan bisnis digital kamu."
    },
    {
      category: "domain",
      tag: "DOMAIN .MY.ID",
      title: "registrasi domain my id",
      price: "mulai dari 15k",
      desc: "Domain ekonomis untuk website pribadi, portofolio, maupun kebutuhan bisnis online."
    },
    {
      category: "domain",
      tag: "DOMAIN .NET",
      title: "registrasi domain dot net",
      price: "mulai dari 180k",
      desc: "Gunakan domain .net untuk membangun identitas website yang profesional dan mudah diingat."
    },
    {
      category: "domain",
      tag: "DOMAIN .ID",
      title: "registrasi domain indonesia",
      price: "mulai dari 200k",
      desc: "Tampilkan identitas lokal bisnis kamu dengan domain .id yang profesional dan terpercaya."
    },
    {
      category: "domain",
      tag: "DOMAIN .ONLINE",
      title: "registrasi domain online",
      price: "mulai dari 30k",
      desc: "Domain modern untuk website bisnis, toko online, maupun proyek digital kamu."
    },
    {
      category: "domain",
      tag: "CLOUDFLARE",
      title: "jasa konfigurasi cloudflare",
      price: "mulai dari 15k",
      desc: "Bantu hubungkan domain dengan Cloudflare untuk pengelolaan DNS dan fitur perlindungan website."
    },
    {
      category: "domain",
      tag: "DNS MANAGEMENT",
      title: "jasa pengaturan dns domain",
      price: "mulai dari 10k",
      desc: "Atur DNS domain sesuai kebutuhan agar dapat terhubung dengan server dan layanan website."
    },
    {
      category: "domain",
      tag: "EMAIL HOSTING",
      title: "layanan email profesional",
      price: "mulai dari 20k",
      desc: "Gunakan email dengan nama domain sendiri untuk mendukung komunikasi bisnis yang lebih profesional."
    },
    {
      category: "domain",
      tag: "PRIVATE NAMESERVER",
      title: "jasa konfigurasi nameserver pribadi",
      price: "mulai dari 25k",
      desc: "Konfigurasi private nameserver untuk kebutuhan pengelolaan domain dan infrastruktur hosting."
    },
    {
      category: "cloud",
      tag: "DOMAIN TRANSFER",
      title: "layanan pemindahan domain",
      price: "mulai dari 35k",
      desc: "Pindahkan domain ke penyedia layanan lain dengan proses transfer yang lebih praktis."
    },
    {
      category: "server",
      tag: "GAME SERVER",
      title: "hosting server game multiplayer",
      price: "mulai dari 15k",
      desc: "Jalankan server game multiplayer dengan layanan hosting yang dirancang untuk pengalaman bermain lebih nyaman."
    },
    {
      category: "server",
      tag: "MINECRAFT HOSTING",
      title: "hosting server minecraft",
      price: "mulai dari 15k",
      desc: "Buat server Minecraft sendiri dan ajak teman bermain bersama dengan pengelolaan server yang mudah."
    },
    {
      category: "server",
      tag: "BOT HOSTING",
      title: "hosting bot online 24 jam",
      price: "mulai dari 15k",
      desc: "Jalankan bot favoritmu dengan layanan hosting praktis untuk membantu menjaga bot tetap online."
    },
    {
      category: "server",
      tag: "NODE.JS HOSTING",
      title: "hosting aplikasi berbasis node js",
      price: "mulai dari 20k",
      desc: "Hosting khusus aplikasi Node.js dengan pengelolaan mudah untuk berbagai kebutuhan proyek digital."
    },
    {
      category: "server",
      tag: "PYTHON HOSTING",
      title: "hosting aplikasi python",
      price: "mulai dari 20k",
      desc: "Jalankan aplikasi dan program Python melalui layanan hosting yang praktis dan fleksibel."
    },
    {
      category: "server",
      tag: "WEB HOSTING",
      title: "hosting website cepat dan praktis",
      price: "mulai dari 10k",
      desc: "Publikasikan website dengan layanan web hosting yang praktis, mudah dikelola, dan cocok untuk berbagai kebutuhan."
    },
    {
      category: "server",
      tag: "CLOUD HOSTING",
      title: "hosting berbasis cloud",
      price: "mulai dari 25k",
      desc: "Nikmati teknologi cloud hosting untuk kebutuhan website dan aplikasi dengan pengelolaan yang fleksibel."
    },
    {
      category: "server",
      tag: "RESELLER HOSTING",
      title: "jualan layanan web hosting",
      price: "mulai dari 50k",
      desc: "Mulai bisnis web hosting sendiri dan tawarkan layanan hosting kepada pelanggan dengan lebih mudah."
    },
    {
      category: "server",
      tag: "DEDICATED SERVER",
      title: "server fisik khusus performa tinggi",
      price: "mulai dari 250k",
      desc: "Dapatkan sumber daya server khusus untuk kebutuhan aplikasi, website, dan sistem berskala besar."
    },
    {
      category: "server",
      tag: "STORAGE HOSTING",
      title: "layanan penyimpanan data online",
      price: "mulai dari 30k",
      desc: "Solusi penyimpanan berbasis server untuk membantu mengelola file dan data digital secara terpusat."
    },
    {
      category: "server",
      tag: "PROXY HOSTING",
      title: "layanan hosting proxy",
      price: "mulai dari 15k",
      desc: "Layanan hosting proxy untuk kebutuhan koneksi dan pengelolaan jaringan sesuai konfigurasi yang tersedia."
    },
    { category: "cloud", tag: "DOMAIN & SSL", title: "Registrasi Domain & Cloudflare Pro", price: "Mulai Rp 25K", desc: "Pendaftaran domain (.com, .id, .my.id, .xyz, .store) lengkap dengan setup DNS, SSL, dan proteksi anti-DDoS." },
    { category: "cloud", tag: "MAINTENANCE", title: "Fix Error, Install Script & Optimasi", price: "Mulai Rp 20K", desc: "Jasa instalasi panel, konfigurasi Nginx/PM2, migrasi website, serta perbaikan bug script atau server." }
  ],

  // 7. DAFTAR ULASAN & TESTIMONI BINTANG 5
  reviews: [
    {
      category: "server",
      name: "Keyla Putri",
      initials: "KP",
      service: "Beli Server Panel",
      comment: "Mantap deh pokoknya beli di Melvin ini, rekomendasi dari temen, josjis pokoknya.",
      date: "2 bulan yang lalu"
    },
    {
      category: "vps",
      name: "Kenzo Pratama",
      initials: "KP",
      service: "beli vps r16c4",
      comment: "mantap vps nya tahan lama harga terjangkau, pokoknya rekomendasi banget deh beli di melvin ini, admin nya juga ramah sabar gak ribet juga mantap deh",
      date: "9 hari yang lalu"
    },
    {
      category: "web",
      name: "Rizky Pratama",
      initials: "RP",
      service: "Pembuatan Website Store & QRIS",
      comment: "Pengerjaan webnya super cepat dan desainnya elegan banget. Integrasi QRIS otomatisnya langsung jalan mulus tanpa kendala. Recommended!",
      date: "2 hari lalu"
    },
    {
      category: "bot",
      name: "Nadia Putri",
      initials: "NP",
      service: "Bot WhatsApp Auto-Order",
      comment: "Orderan toko digital saya sekarang diproses otomatis 24 jam sama bot buatan Melvin. Adminnya ramah banget jelasin cara pakainya dari nol.",
      date: "4 hari lalu"
    },
    {
      category: "vps",
      name: "Diana",
      initials: "D",
      service: "Beli VPS",
      comment: "Mantap deh pelayanannya di kak Melvin ini.",
      date: "2 hari yang lalu"
    },
    {
      category: "server",
      name: "Dimas Saputra",
      initials: "DS",
      service: "Cloud VPS KVM 4GB SG",
      comment: "Udah langganan VPS 4 bulan di sini, jaringan stabil banget, ping rendah ke Indo, dan belum pernah down sama sekali. Mantap!",
      date: "1 minggu lalu"
    },
    {
      category: "server",
      name: "Fajar Nugroho",
      initials: "FN",
      service: "Panel Pterodactyl Private",
      comment: "Panelnya ringan dan anti-delay buat jalanin script bot multi-device. Proses aktivasi setelah transfer cuma hitungan menit langsung beres.",
      date: "1 minggu lalu"
    },
    {
      category: "vps",
      name: "Mora Seraphim",
      initials: "MS",
      service: "Buy Server VPS + Domain",
      comment: "Rekomendasi banget sih buat kalian yang lagi nyari kebutuhan hosting, di Melvin aja.",
      date: "5 hari yang lalu"
    },
    {
      category: "web",
      name: "Prabowo",
      initials: "P",
      service: "Fix Error Website",
      comment: "Awalnya bingung ini kenapa error semua, tapi setelah order fix error di Melvin, langsung lancar semua.",
      date: "7 hari yang lalu"
    },
    {
      category: "bot",
      name: "Dimas Jalu",
      initials: "DJ",
      service: "Beli Bot WA MD",
      comment: "Mantap script atau botnya, semua fiturnya gak pasaran dan tampilannya juga keren banget.",
      date: "8 hari yang lalu"
    },
    {
      category: "web",
      name: "Alya Rahmadani",
      initials: "AR",
      service: "Landing Page + Domain .COM",
      comment: "Revisi dilayani dengan sabar sampai tampilannya pas sesuai keinginan. SSL & domain langsung aktif rapi, harga juga sangat bersahabat.",
      date: "2 minggu lalu"
    },
    {
      category: "bot",
      name: "Kevin Wijaya",
      initials: "KW",
      service: "Bot Telegram & Discord Moderation",
      comment: "Fitur botnya lengkap sesuai request server komunitas kami. Webhook notifikasi transaksi masuk real-time, kualitas kodenya bersih.",
      date: "2 minggu lalu"
    },
    {
      category: "web",
      name: "Ahmad Syuri",
      initials: "AS",
      service: "Jasa Bikin Web",
      comment: "Aku sempat bingung mau buat web store online ku gimana, akhirnya teman merekomendasikan Melvin, dan ternyata cuma butuh 2 hari web ku beres sesuai yang aku mau.",
      date: "1 bulan yang lalu"
    },
    {
      category: "vps",
      name: "Rizal Putra",
      initials: "RP",
      service: "Beli VPS",
      comment: "Kemarin bingung mau beli VPS di mana yang awet dan murah, terus cari tahu dan nemu Melvin ini. VPS-nya murah, tahan lama, dan orangnya ramah.",
      date: "2 hari yang lalu"
    },
    {
      category: "server",
      name: "Rizky Ramadhan",
      initials: "RR",
      service: "RDP Hosting",
      comment: "RDP berjalan lancar dan mudah digunakan. Proses setup juga cepat dan pelayanannya responsif.",
      date: "2 hari lalu"
    },
    {
      category: "server",
      name: "Fajar Maulana",
      initials: "FM",
      service: "Minecraft Hosting",
      comment: "Hosting Minecraft sangat membantu untuk main bareng teman. Pengelolaannya juga cukup mudah.",
      date: "3 hari lalu"
    },
    {
      category: "server",
      name: "Dimas Saputra",
      initials: "DS",
      service: "Bot Hosting",
      comment: "Bot sekarang bisa berjalan lebih stabil. Proses pemasangannya juga dibantu sampai selesai.",
      date: "5 hari lalu"
    },
    {
      category: "server",
      name: "Andika Putra",
      initials: "AP",
      service: "Node.js Hosting",
      comment: "Aplikasi Node.js berhasil dijalankan tanpa kendala. Pelayanan cepat dan penjelasannya mudah dipahami.",
      date: "1 minggu lalu"
    },
    {
      category: "server",
      name: "Rafi Alfarizi",
      initials: "RA",
      service: "Python Hosting",
      comment: "Aplikasi Python berhasil online. Setup cukup praktis dan sesuai kebutuhan proyek saya.",
      date: "1 minggu lalu"
    },
    {
      category: "server",
      name: "Kevin Alexander",
      initials: "KA",
      service: "Web Hosting",
      comment: "Website berhasil online dengan lancar. Proses konfigurasi domain juga dibantu sampai selesai.",
      date: "2 minggu lalu"
    },
    {
      category: "server",
      name: "Ilham Akbar",
      initials: "IA",
      service: "Cloud Hosting",
      comment: "Layanan hosting mudah dikelola dan proses setup berjalan dengan baik. Recommended!",
      date: "2 minggu lalu"
    },
    {
      category: "server",
      name: "Reza Firmansyah",
      initials: "RF",
      service: "Reseller Hosting",
      comment: "Cocok untuk mulai bisnis hosting sendiri. Penjelasan sistem reseller juga cukup jelas.",
      date: "3 minggu lalu"
    },
    {
      category: "server",
      name: "Ardiansyah Putra",
      initials: "AP",
      service: "Dedicated Server",
      comment: "Server berhasil dikonfigurasi sesuai kebutuhan. Komunikasi dan proses pengerjaannya juga jelas.",
      date: "1 bulan lalu"
    },
    {
      category: "server",
      name: "Farhan Hidayat",
      initials: "FH",
      service: "Storage Hosting",
      comment: "Penyimpanan online sangat membantu untuk mengelola file proyek. Setup-nya juga praktis.",
      date: "1 bulan lalu"
    },
    {
      category: "server",
      name: "Bima Pratama",
      initials: "BP",
      service: "Proxy Hosting",
      comment: "Konfigurasi layanan berjalan sesuai kebutuhan. Admin juga membantu menjelaskan pengaturannya.",
      date: "1 bulan lalu"
    },
    {
      category: "jasa",
      name: "Bagas Prakoso",
      initials: "BP",
      service: "Install Panel & Optimasi Nginx",
      comment: "Sempat pusing error SSL dan Nginx di VPS sendiri, dibantu Melvin langsung beres dan dikasih tips keamanannya juga.",
      date: "3 minggu lalu"
    },
    {
      category: "jasa",
      name: "Rangga Pratama",
      initials: "RP",
      service: "Install Docker",
      comment: "Docker berhasil dipasang dan dikonfigurasi dengan baik. Penjelasannya juga mudah dipahami.",
      date: "4 hari lalu"
    },
    {
      category: "jasa",
      name: "Aditya Nugraha",
      initials: "AN",
      service: "Install MySQL",
      comment: "Database berhasil dibuat dan dikonfigurasi. Proses pengerjaan cepat dan rapi.",
      date: "6 hari lalu"
    },
    {
      category: "jasa",
      name: "Fikri Ramadhan",
      initials: "FR",
      service: "Install PHP",
      comment: "Konfigurasi PHP berjalan lancar. Website yang sebelumnya error sekarang sudah bisa dijalankan.",
      date: "1 minggu lalu"
    },
    {
      category: "jasa",
      name: "Yoga Pratama",
      initials: "YP",
      service: "Deploy Laravel",
      comment: "Project Laravel berhasil online. Semua konfigurasi dibantu sampai website dapat diakses.",
      date: "1 minggu lalu"
    },
    {
      category: "jasa",
      name: "Alvin Syahputra",
      initials: "AS",
      service: "Deploy Website",
      comment: "Website berhasil dipindahkan ke hosting. Hasilnya sesuai harapan dan pengerjaannya cukup cepat.",
      date: "2 minggu lalu"
    },
    {
      category: "jasa",
      name: "Daffa Kurniawan",
      initials: "DK",
      service: "Migrasi Server",
      comment: "Pemindahan data berjalan lancar. File dan konfigurasi berhasil dipindahkan sesuai kebutuhan.",
      date: "2 minggu lalu"
    },
    {
      category: "jasa",
      name: "Rizal Maulana",
      initials: "RM",
      service: "Optimasi Server",
      comment: "Konfigurasi server menjadi lebih rapi setelah optimasi. Pelayanan juga sangat membantu.",
      date: "3 minggu lalu"
    },
    {
      category: "jasa",
      name: "Hendra Wijaya",
      initials: "HW",
      service: "Setup Database",
      comment: "Database berhasil dibuat tanpa kendala. Proses pengerjaan profesional dan komunikatif.",
      date: "3 minggu lalu"
    },
    {
      category: "jasa",
      name: "Naufal Akbar",
      initials: "NA",
      service: "Fix Error Server",
      comment: "Masalah konfigurasi server berhasil ditangani. Akhirnya aplikasi saya bisa berjalan kembali.",
      date: "1 bulan lalu"
    },
    {
      category: "jasa",
      name: "Rian Setiawan",
      initials: "RS",
      service: "Setup Subdomain",
      comment: "Subdomain berhasil terhubung dengan website. Prosesnya simpel dan tidak ribet.",
      date: "1 bulan lalu"
    },
    {
      category: "jasa",
      name: "Fauzan Hakim",
      initials: "FH",
      service: "Setup Firewall",
      comment: "Pengaturan firewall dibantu dengan baik. Sekarang konfigurasi akses server lebih tertata.",
      date: "1 bulan lalu"
    },
    {
      category: "jasa",
      name: "Doni Saputra",
      initials: "DS",
      service: "Setup Cron Job",
      comment: "Tugas otomatis server berhasil dikonfigurasi. Sangat membantu untuk kebutuhan aplikasi saya.",
      date: "1 bulan lalu"
    },
    {
      category: "jasa",
      name: "Arya Pradana",
      initials: "AP",
      service: "Custom Egg",
      comment: "Egg custom berhasil dibuat sesuai kebutuhan aplikasi. Konfigurasinya juga dijelaskan dengan jelas.",
      date: "2 minggu lalu"
    },
    {
      category: "jasa",
      name: "Rafli Firmansyah",
      initials: "RF",
      service: "Custom Theme",
      comment: "Tampilan panel menjadi lebih menarik dan modern. Hasil desainnya cukup memuaskan.",
      date: "3 minggu lalu"
    },
    {
      category: "jasa",
      name: "Evan Pratama",
      initials: "EP",
      service: "Monitoring Server",
      comment: "Pemantauan resource server jadi lebih mudah. Informasi penggunaan server juga lebih jelas.",
      date: "1 bulan lalu"
    },
    {
      category: "domain",
      name: "Zidan Alfarizi",
      initials: "ZA",
      service: "Domain .COM",
      comment: "Domain berhasil didaftarkan dan dihubungkan ke website. Prosesnya mudah dan dibantu sampai selesai.",
      date: "5 hari lalu"
    },
    {
      category: "domain",
      name: "Raka Saputra",
      initials: "RS",
      service: "Domain .MY.ID",
      comment: "Pilihan domain ekonomis untuk website pribadi. Proses pengaturannya juga cukup mudah.",
      date: "1 minggu lalu"
    },
    {
      category: "server",
      name: "Muhammad Alfarizi",
      initials: "MA",
      service: "RDP Hosting",
      comment: "Awalnya saya mencari layanan RDP yang mudah digunakan untuk kebutuhan pekerjaan sehari-hari. Setelah mencoba layanan dari Melvin, proses setup berjalan cukup lancar dan semuanya dijelaskan dengan detail. Sejauh ini pengalaman penggunaannya sangat membantu.",
      date: "2 hari lalu"
    },
    {
      category: "server",
      name: "Rizky Firmansyah",
      initials: "RF",
      service: "Minecraft Hosting",
      comment: "Saya pesan Minecraft Hosting untuk bermain bersama teman-teman. Proses pembuatan server dibantu sampai selesai, konfigurasi juga disesuaikan dengan kebutuhan. Sekarang lebih mudah mengelola server sendiri tanpa harus bingung dengan pengaturan teknis.",
      date: "3 hari lalu"
    },
    {
      category: "server",
      name: "Daffa Alamsyah",
      initials: "DA",
      service: "Bot Hosting",
      comment: "Sebelumnya bot saya sering mengalami kendala ketika dijalankan di perangkat sendiri. Setelah menggunakan layanan Bot Hosting, proses pemasangannya jauh lebih praktis. Admin juga membantu menjelaskan cara mengelola aplikasi dan memantau penggunaan resource server.",
      date: "4 hari lalu"
    },
    {
      category: "server",
      name: "Kevin Ramadhan",
      initials: "KR",
      service: "Node.js Hosting",
      comment: "Saya membutuhkan hosting untuk menjalankan project Node.js yang sedang dikembangkan. Dibantu mulai dari upload file, konfigurasi dependency, sampai aplikasi berhasil dijalankan. Pelayanannya komunikatif dan setiap kendala dijelaskan dengan cukup detail.",
      date: "5 hari lalu"
    },
    {
      category: "server",
      name: "Fahri Maulana",
      initials: "FM",
      service: "Python Hosting",
      comment: "Awalnya cukup kesulitan mencari hosting yang sesuai untuk project Python saya. Setelah menggunakan layanan ini, proses konfigurasi menjadi lebih mudah. Admin juga membantu memberikan arahan mengenai cara menjalankan aplikasi agar bisa bekerja sesuai kebutuhan.",
      date: "6 hari lalu"
    },
    {
      category: "server",
      name: "Arkan Pratama",
      initials: "AP",
      service: "Web Hosting",
      comment: "Saya menggunakan layanan ini untuk mengonlinekan website pribadi. Proses pemasangan dan pengaturan hosting dibantu dengan baik dari awal sampai selesai. Website berhasil diakses dan saya juga mendapatkan penjelasan mengenai pengelolaan file website.",
      date: "1 minggu lalu"
    },
    {
      category: "server",
      name: "Fajar Hidayat",
      initials: "FH",
      service: "Cloud Hosting",
      comment: "Layanan cloud hosting cukup mudah dipahami meskipun sebelumnya saya belum terlalu mengerti cara pengelolaannya. Proses aktivasi dan konfigurasi berjalan lancar. Sangat membantu untuk kebutuhan menjalankan beberapa proyek digital.",
      date: "1 minggu lalu"
    },
    {
      category: "server",
      name: "Nanda Saputra",
      initials: "NS",
      service: "Reseller Hosting",
      comment: "Saya tertarik mencoba bisnis hosting sendiri dan akhirnya memilih layanan reseller hosting. Penjelasan mengenai sistem pengelolaan dan cara melayani pelanggan cukup lengkap. Cocok untuk yang ingin mulai mengembangkan bisnis digital dari awal.",
      date: "2 minggu lalu"
    },
    {
      category: "server",
      name: "Rangga Wijaya",
      initials: "RW",
      service: "Dedicated Server",
      comment: "Saya membutuhkan server khusus untuk menjalankan beberapa layanan digital. Proses konsultasi dan pemilihan spesifikasi cukup membantu sehingga bisa disesuaikan dengan kebutuhan proyek. Komunikasinya juga jelas dari awal pemesanan.",
      date: "2 minggu lalu"
    },
    {
      category: "server",
      name: "Aditya Firmansyah",
      initials: "AF",
      service: "Storage Hosting",
      comment: "Layanan penyimpanan ini membantu saya mengelola berbagai file proyek dengan lebih teratur. Proses konfigurasi cukup mudah dan admin menjelaskan cara penggunaan layanan dengan baik. Sejauh ini cukup sesuai dengan kebutuhan saya.",
      date: "3 minggu lalu"
    },
    {
      category: "server",
      name: "Ilham Ramadhan",
      initials: "IR",
      service: "Game Server",
      comment: "Saya memesan layanan game server untuk komunitas kecil bersama teman-teman. Proses pengaturan awal dibantu dengan baik dan konfigurasi server disesuaikan dengan kebutuhan permainan. Pengelolaannya juga cukup mudah dipahami.",
      date: "3 minggu lalu"
    },
    {
      category: "jasa",
      name: "Bagas Prakoso",
      initials: "BP",
      service: "Install Panel & Optimasi Nginx",
      comment: "Awalnya VPS saya mengalami beberapa masalah pada konfigurasi SSL dan Nginx sehingga website tidak bisa diakses dengan normal. Setelah meminta bantuan Melvin, konfigurasi diperiksa satu per satu dan masalah berhasil ditemukan. Selain diperbaiki, saya juga mendapatkan penjelasan mengenai pengaturan server agar lebih mudah dikelola.",
      date: "3 minggu lalu"
    },
    {
      category: "jasa",
      name: "Rafi Kurniawan",
      initials: "RK",
      service: "Install Docker",
      comment: "Saya membutuhkan Docker untuk menjalankan beberapa aplikasi dalam container terpisah. Sebelumnya masih bingung dengan proses instalasi dan konfigurasinya. Setelah menggunakan jasa ini, semuanya dibantu sampai selesai dan diberikan panduan dasar untuk penggunaan selanjutnya.",
      date: "4 hari lalu"
    },
    {
      category: "jasa",
      name: "Dimas Arya",
      initials: "DA",
      service: "Install MySQL",
      comment: "Database MySQL yang saya butuhkan berhasil dipasang dan dikonfigurasi sesuai kebutuhan aplikasi. Saya juga dibantu memahami pengaturan database dan cara menghubungkannya dengan project. Proses pengerjaan cukup rapi dan komunikasinya mudah dipahami.",
      date: "5 hari lalu"
    },
    {
      category: "jasa",
      name: "Yoga Setiawan",
      initials: "YS",
      service: "Deploy Laravel",
      comment: "Project Laravel saya sebelumnya hanya berjalan di localhost dan ingin segera dipublikasikan secara online. Proses deployment dibantu mulai dari konfigurasi environment, database, hingga web server. Sekarang project sudah dapat diakses melalui domain sendiri.",
      date: "1 minggu lalu"
    },
    {
      category: "jasa",
      name: "Fauzan Akbar",
      initials: "FA",
      service: "Migrasi Server",
      comment: "Saya perlu memindahkan beberapa file dan konfigurasi dari server lama ke server baru. Awalnya khawatir ada konfigurasi yang tertinggal, tetapi proses migrasi dilakukan dengan terencana. Saya juga mendapatkan informasi mengenai hasil pemindahan dan pengecekan layanan.",
      date: "1 minggu lalu"
    },
    {
      category: "jasa",
      name: "Rizal Maulana",
      initials: "RM",
      service: "Optimasi Server",
      comment: "Server saya sebelumnya memiliki beberapa konfigurasi yang kurang optimal. Setelah dilakukan pemeriksaan dan penyesuaian, pengelolaan resource menjadi lebih teratur. Penjelasan mengenai perubahan konfigurasi juga diberikan sehingga saya bisa memahami apa saja yang diperbaiki.",
      date: "2 minggu lalu"
    },
    {
      category: "jasa",
      name: "Andika Saputra",
      initials: "AS",
      service: "Fix Error Server",
      comment: "Sempat mengalami kendala ketika menjalankan aplikasi karena terdapat kesalahan konfigurasi pada server. Saya mencoba memperbaikinya sendiri tetapi belum berhasil menemukan penyebabnya. Setelah dibantu, masalah berhasil diidentifikasi dan diberikan penjelasan supaya lebih mudah melakukan pengecekan berikutnya.",
      date: "2 minggu lalu"
    },
    {
      category: "jasa",
      name: "Naufal Pratama",
      initials: "NP",
      service: "Setup Firewall",
      comment: "Saya membutuhkan bantuan untuk mengatur firewall pada server agar akses jaringan lebih tertata. Konfigurasi dilakukan sesuai kebutuhan layanan yang digunakan. Saya juga mendapatkan penjelasan mengenai aturan akses yang diterapkan sehingga lebih memahami pengelolaan keamanan server.",
      date: "3 minggu lalu"
    },
    {
      category: "jasa",
      name: "Evan Maulana",
      initials: "EM",
      service: "Setup Database",
      comment: "Pembuatan database untuk project website saya berjalan lancar. Mulai dari pembuatan database, pengaturan user, hingga konfigurasi koneksi aplikasi semuanya dijelaskan dengan baik. Sangat membantu terutama untuk saya yang masih belajar mengelola database server.",
      date: "3 minggu lalu"
    },
    {
      category: "jasa",
      name: "Doni Firmansyah",
      initials: "DF",
      service: "Custom Theme",
      comment: "Saya ingin mengubah tampilan panel agar terlihat lebih modern dan tidak terlalu monoton. Hasil desainnya sesuai dengan konsep yang saya inginkan. Tampilan menjadi lebih menarik dan tetap nyaman digunakan untuk mengelola layanan hosting.",
      date: "1 bulan lalu"
    },
    {
      category: "jasa",
      name: "Arya Nugraha",
      initials: "AN",
      service: "Monitoring Server",
      comment: "Saya membutuhkan sistem pemantauan untuk mengetahui kondisi resource server yang digunakan. Setelah dibantu melakukan konfigurasi, informasi penggunaan resource menjadi lebih mudah dipantau. Ini sangat membantu untuk mengetahui kondisi layanan secara berkala.",
      date: "1 bulan lalu"
    },
    {
      category: "domain",
      name: "Farel Hidayat",
      initials: "FH",
      service: "Domain .COM",
      comment: "Akhirnya website bisnis saya bisa menggunakan domain sendiri. Proses registrasi dan penghubungan domain ke hosting dibantu sampai selesai. Saya juga mendapatkan informasi mengenai pengaturan DNS dan masa aktif domain.",
      date: "4 hari lalu"
    },
    {
      category: "domain",
      name: "Raka Firmansyah",
      initials: "RF",
      service: "Domain .MY.ID",
      comment: "Saya mencari domain dengan harga terjangkau untuk membuat website portofolio pribadi. Proses pemesanan cukup mudah dan pengaturannya juga dibantu. Sekarang website sudah memiliki alamat domain sendiri sehingga terlihat lebih profesional.",
      date: "1 minggu lalu"
    },
    {
      category: "domain",
      name: "Alvin Pratama",
      initials: "AP",
      service: "Cloudflare & DNS",
      comment: "Sebelumnya saya cukup bingung menghubungkan domain dengan Cloudflare karena beberapa pengaturan DNS belum sesuai. Setelah mendapatkan bantuan, konfigurasi berhasil disesuaikan dan domain dapat terhubung dengan server. Penjelasannya juga cukup lengkap.",
      date: "2 minggu lalu"
    },
    {
      category: "domain",
      name: "Fikri Saputra",
      initials: "FS",
      service: "Email Hosting",
      comment: "Saya ingin memiliki email dengan nama domain sendiri untuk kebutuhan komunikasi bisnis. Proses konfigurasi dibantu mulai dari pengaturan email sampai pengecekan penggunaannya. Hasilnya sesuai dengan kebutuhan dan terlihat lebih profesional.",
      date: "2 minggu lalu"
    },
    {
      category: "domain",
      name: "Hendra Prakoso",
      initials: "HP",
      service: "DNS Management",
      comment: "Ada beberapa record DNS website yang perlu diperbaiki karena domain belum terhubung dengan benar. Setelah dibantu melakukan pengecekan, pengaturan berhasil disesuaikan dengan konfigurasi server. Sekarang saya lebih memahami fungsi setiap record DNS.",
      date: "3 minggu lalu"
    },
    {
      category: "domain",
      name: "Rian Alamsyah",
      initials: "RA",
      service: "Setup SSL",
      comment: "Website saya sebelumnya belum menggunakan HTTPS dan saya ingin memasang SSL agar koneksi lebih aman. Proses pemasangan dan konfigurasi dibantu sampai selesai. Sekarang website sudah dapat diakses menggunakan HTTPS dengan konfigurasi yang sesuai.",
      date: "3 minggu lalu"
    },
    {
      category: "domain",
      name: "Kevin Maulana",
      initials: "KM",
      service: "Domain Transfer",
      comment: "Saya ingin memindahkan domain dari provider lama ke layanan baru dan sempat bingung dengan prosedurnya. Proses transfer dibantu dengan penjelasan setiap tahapnya. Pengaturan domain juga diperiksa kembali setelah proses pemindahan selesai.",
      date: "1 bulan lalu"
    },
    {
      category: "domain",
      name: "Daffa Ramadhan",
      initials: "DR",
      service: "Private Nameserver",
      comment: "Saya membutuhkan private nameserver untuk pengelolaan domain dan layanan hosting sendiri. Konfigurasi dibantu mulai dari pengaturan nameserver hingga pengecekan koneksi. Penjelasannya cukup detail dan membantu saya memahami prosesnya.",
      date: "1 bulan lalu"
    },
    {
      category: "domain",
      name: "Dika Pratama",
      initials: "DP",
      service: "Cloudflare & DNS Management",
      comment: "Pengaturan DNS berhasil dilakukan. Domain sekarang sudah terhubung dengan server sesuai kebutuhan.",
      date: "2 minggu lalu"
    },
    {
      category: "domain",
      name: "Farel Ramadhan",
      initials: "FR",
      service: "Email Hosting",
      comment: "Email dengan domain sendiri berhasil dibuat. Cocok untuk kebutuhan komunikasi bisnis.",
      date: "3 minggu lalu"
    },
    {
      category: "server",
      name: "Bagas Prakoso",
      initials: "BP",
      service: "Install Panel & Optimasi Nginx",
      comment: "Sempat pusing error SSL dan Nginx di VPS sendiri, dibantu Melvin langsung beres dalam 15 menit dan dikasih tips keamanannya juga.",
      date: "3 minggu lalu"
    },
    {
      category: "web",
      name: "Siti Nurhaliza",
      initials: "SN",
      service: "Web Portofolio & Bio Payment",
      comment: "Tampilannya modern banget dibuka di HP maupun laptop. Klien saya jadi makin percaya karena halaman identitas dan pembayarannya rapi.",
      date: "1 bulan yang lalu"
    }
  ],

  // Feed aktivitas langsung untuk Flow Telemetry Bar bawah
  hudTickerFeed: [
    "[DEV] Webhook QRIS Listener Active",
    "[DEPLOY] Pterodactyl NVMe Node Ready",
    "[BOT] WhatsApp & Telegram Engine Online",
    "[SEC] DDoS Mitigation Shield Verified",
    "[GIT] Commit #9f4a2c Merged to Main"
  ]
};

const SOCIAL_BRANDS = {
  whatsapp: {
    color: "#25D366",
    bg: "rgba(37, 211, 102, 0.14)",
    svg: '<svg viewBox="0 0 24 24"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.475 1.331 4.988L2 22l5.188-1.359a9.927 9.927 0 004.843 1.258h.004c5.515 0 9.968-4.453 9.968-9.969 0-2.663-1.037-5.167-2.92-7.05A9.904 9.904 0 0012.031 2zm5.82 14.256c-.245.69-1.425 1.32-1.972 1.402-.504.075-1.142.107-1.842-.116-.424-.135-.969-.316-1.666-.617-2.931-1.265-4.845-4.218-4.991-4.413-.146-.195-1.191-1.585-1.191-3.023 0-1.438.753-2.145 1.02-2.438.268-.293.584-.366.779-.366.195 0 .39.002.56.01.18.009.421-.068.658.502.244.585.828 2.023.901 2.17.073.146.122.317.024.512-.097.195-.146.317-.292.488-.146.17-.307.38-.439.512-.146.146-.299.305-.128.598.17.292.757 1.249 1.625 2.023 1.117.996 2.058 1.305 2.35 1.451.293.146.463.122.634-.073.17-.195.731-.853.926-1.146.195-.292.39-.244.658-.146.268.097 1.706.805 1.998.951.293.146.488.22.561.341.073.122.073.707-.172 1.397z"/></svg>'
  },
  telegram: {
    color: "#26A5E4",
    bg: "rgba(38, 165, 228, 0.14)",
    svg: '<svg viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>'
  },
  channel: {
    color: "#38BDF8",
    bg: "rgba(56, 189, 248, 0.14)",
    svg: '<svg viewBox="0 0 24 24"><path d="M18 8a3 3 0 0 1 2.83 2H22v4h-1.17A3 3 0 0 1 18 16v3a1 1 0 0 1-1.55.83L11 16H6a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h5l5.45-3.83A1 1 0 0 1 18 5v3z"/></svg>'
  },
  instagram: {
    color: "#E4405F",
    bg: "rgba(228, 64, 95, 0.14)",
    svg: '<svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>'
  },
  tiktok: {
    color: "#00F2FE",
    bg: "rgba(0, 242, 254, 0.14)",
    svg: '<svg viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>'
  },
  discord: {
    color: "#5865F2",
    bg: "rgba(88, 101, 242, 0.16)",
    svg: '<svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>'
  },
  youtube: {
    color: "#FF0000",
    bg: "rgba(255, 0, 0, 0.14)",
    svg: '<svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>'
  },
  twitter: {
    color: "#94A3B8",
    bg: "rgba(148, 163, 184, 0.16)",
    svg: '<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
  }
};

let isMusicPlaying = false;
let hudTickerIndex = 0;
let gateCompleted = false;
let gateTimer = null;
let selectedDlPlatform = 'auto';

function completeWelcomeGate() {
  if (gateCompleted) return;
  gateCompleted = true;
  if (gateTimer) clearInterval(gateTimer);

  const gate = document.getElementById('melvin-welcome-gate');
  const percentEl = document.getElementById('gate-percent-text');
  const barFill = document.getElementById('gate-bar-fill');
  const statusLabel = document.getElementById('gate-status-label');

  if (percentEl) percentEl.textContent = '100%';
  if (barFill) barFill.style.width = '100%';
  if (statusLabel) statusLabel.textContent = 'ACCESS GRANTED — OPENING PORTAL';

  ['boot-step-1', 'boot-step-2', 'boot-step-3', 'boot-step-4'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  });

  setTimeout(() => {
    if (gate) gate.classList.add('gate-opening');
    document.body.classList.remove('gate-locked');
    document.body.classList.add('portal-revealed');

    setTimeout(() => {
      if (gate) gate.classList.add('gate-hidden');
    }, 880);
  }, 180);
}

function skipWelcomeGate() {
  completeWelcomeGate();
}

function runWelcomeGate() {
  const percentEl = document.getElementById('gate-percent-text');
  const barFill = document.getElementById('gate-bar-fill');
  const statusLabel = document.getElementById('gate-status-label');
  const step1 = document.getElementById('boot-step-1');
  const step2 = document.getElementById('boot-step-2');
  const step3 = document.getElementById('boot-step-3');
  const step4 = document.getElementById('boot-step-4');

  const totalDuration = 2050;
  const startTime = performance.now();

  gateTimer = setInterval(() => {
    const elapsed = performance.now() - startTime;
    const rawRatio = Math.min(elapsed / totalDuration, 1);
    const eased = 1 - Math.pow(1 - rawRatio, 2.1);
    const pct = Math.min(100, Math.floor(eased * 100));

    if (percentEl) percentEl.textContent = String(pct).padStart(2, '0') + '%';
    if (barFill) barFill.style.width = pct + '%';

    if (pct >= 8 && step1) step1.classList.add('active');
    if (pct >= 34 && step2) {
      step2.classList.add('active');
      if (statusLabel) statusLabel.textContent = 'HANDSHAKING EDGE NODES...';
    }
    if (pct >= 64 && step3) {
      step3.classList.add('active');
      if (statusLabel) statusLabel.textContent = 'MOUNTING SERVICES & HUD...';
    }
    if (pct >= 90 && step4) {
      step4.classList.add('active');
      if (statusLabel) statusLabel.textContent = 'SYSTEM READY';
    }

    if (rawRatio >= 1) {
      completeWelcomeGate();
    }
  }, 30);
}

function startHudTelemetry() {
  const tickerEl = document.getElementById('hud-activity-ticker');
  const pingEl = document.getElementById('hud-live-ping');
  const loadEl = document.getElementById('hud-sys-load');
  const memEl = document.getElementById('hud-mem-usage');

  setInterval(() => {
    if (tickerEl && MELVIN_CONFIG.hudTickerFeed && MELVIN_CONFIG.hudTickerFeed.length) {
      tickerEl.style.opacity = '0';
      setTimeout(() => {
        hudTickerIndex = (hudTickerIndex + 1) % MELVIN_CONFIG.hudTickerFeed.length;
        tickerEl.textContent = MELVIN_CONFIG.hudTickerFeed[hudTickerIndex];
        tickerEl.style.opacity = '1';
      }, 220);
    }

    if (pingEl) {
      const liveMs = 10 + Math.floor(Math.random() * 6);
      pingEl.textContent = `${liveMs}ms • SG-EDGE`;
    }

    if (loadEl) {
      loadEl.textContent = (0.18 + Math.random() * 0.14).toFixed(2);
    }

    if (memEl) {
      memEl.textContent = `${39 + Math.floor(Math.random() * 7)}%`;
    }
  }, 3400);
}

function createFloatingBubbles() {
  const layer = document.getElementById('bubbles-layer');
  if (!layer) return;
  layer.innerHTML = '';

  const count = MELVIN_CONFIG.bubbleCount || 22;
  for (let i = 0; i < count; i++) {
    const bubble = document.createElement('span');
    bubble.className = 'bubble';

    const size = Math.round(12 + Math.random() * 44);
    const left = (Math.random() * 100).toFixed(2);
    const duration = (11 + Math.random() * 14).toFixed(2);
    const delay = (-Math.random() * 20).toFixed(2);
    const driftX = Math.round((Math.random() - 0.5) * 90);
    const maxOpacity = (0.28 + Math.random() * 0.42).toFixed(2);

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${left}%`;
    bubble.style.animationDuration = `${duration}s`;
    bubble.style.animationDelay = `${delay}s`;
    bubble.style.setProperty('--drift-x', `${driftX}px`);
    bubble.style.setProperty('--max-opacity', maxOpacity);

    layer.appendChild(bubble);
  }
}

function initApp() {
  try {
    runWelcomeGate();
    createFloatingBubbles();
    startHudTelemetry();

    const audioEl = document.getElementById('bg-music');
    if (audioEl) {
      audioEl.src = MELVIN_CONFIG.musicUrl;
      audioEl.volume = MELVIN_CONFIG.musicVolume ?? 0.45;
    }

    const logoContainer = document.getElementById('logo-container');
    if (logoContainer) {
      if (MELVIN_CONFIG.logoUrl) {
        logoContainer.innerHTML = `<img src="${MELVIN_CONFIG.logoUrl}" alt="Logo ${MELVIN_CONFIG.name}" onerror="this.parentElement.innerHTML='<span class=logo-fallback>${MELVIN_CONFIG.fallbackText}</span>'" />`;
      } else {
        logoContainer.innerHTML = `<span class="logo-fallback">${MELVIN_CONFIG.fallbackText}</span>`;
      }
    }

    document.getElementById('brand-name').textContent = MELVIN_CONFIG.name;
    document.getElementById('brand-tagline').textContent = MELVIN_CONFIG.tagline;
    document.getElementById('hero-description').innerHTML = MELVIN_CONFIG.description;

    const waBase = `https://wa.me/${MELVIN_CONFIG.whatsappNumber}`;
    document.getElementById('hero-wa-btn').href = `${waBase}?text=${encodeURIComponent('Halo Melvin, saya ingin konsultasi layanan digital.')}`;
    document.getElementById('pay-confirm-wa').href = `${waBase}?text=${encodeURIComponent('Halo Melvin, saya sudah melakukan pembayaran dan ingin mengirim bukti transfer.')}`;
    const dlOrderBtn = document.getElementById('dl-order-api-btn');
    if (dlOrderBtn) {
      dlOrderBtn.href = `${waBase}?text=${encodeURIComponent('Halo Melvin, saya tertarik membuat website / bot dengan fitur Media Downloader otomatis.')}`;
    }

    document.getElementById('qris-merchant').textContent = MELVIN_CONFIG.qris.merchantName;
    document.getElementById('qris-nmid').textContent = MELVIN_CONFIG.qris.nmid;
    document.getElementById('qris-image').src = MELVIN_CONFIG.qris.imageUrl;
    document.getElementById('modal-qris-img').src = MELVIN_CONFIG.qris.imageUrl;
    document.getElementById('modal-qris-title').textContent = MELVIN_CONFIG.qris.merchantName;

    document.getElementById('wallets-list').innerHTML = MELVIN_CONFIG.wallets.map(w => `
      <div class="wallet-row">
        <div>
          <div class="wallet-provider">${w.provider}</div>
          <div class="wallet-num">${w.number}</div>
          <div class="wallet-owner">${w.owner}</div>
        </div>
        <button class="copy-chip" onclick="copyText('${w.raw}', '${w.provider}')">Salin</button>
      </div>
    `).join('');

    document.getElementById('social-grid').innerHTML = MELVIN_CONFIG.socials.map(s => {
      const key = (s.icon || 'channel').toLowerCase();
      const brand = SOCIAL_BRANDS[key] || SOCIAL_BRANDS.channel;
      return `
        <a href="${s.url}" target="_blank" rel="noopener" class="social-tile">
          <div class="social-icon" style="color:${brand.color};background:${brand.bg};">
            ${brand.svg}
          </div>
          <div class="social-info">
            <h4>${s.name}</h4>
            <span>${s.handle}</span>
          </div>
        </a>
      `;
    }).join('');

    renderServices('all');
    renderReviews('all');
    refreshPing();
    updateClock();
    setInterval(updateClock, 1000);
  } catch (err) {
    completeWelcomeGate();
    showToast('⚠️ Terjadi kendala saat memuat portal.');
  }
}

/* =========================================================
   ALL-IN-ONE MEDIA DOWNLOADER LOGIC (OPSI 2)
   ========================================================= */
function detectPlatformFromUrl(url) {
  const lower = url.toLowerCase();
  if (lower.includes('tiktok.com') || lower.includes('vt.tiktok') || lower.includes('vm.tiktok')) return 'tiktok';
  if (lower.includes('youtube.com') || lower.includes('youtu.be') || lower.includes('music.youtube')) return 'youtube';
  if (lower.includes('instagram.com') || lower.includes('instagr.am')) return 'instagram';
  if (lower.includes('twitter.com') || lower.includes('x.com') || lower.includes('facebook.com') || lower.includes('fb.watch')) return 'twitter';
  return 'unknown';
}

function selectDlPlatform(plat, btn) {
  selectedDlPlatform = plat;
  document.querySelectorAll('.dl-plat-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const badge = document.getElementById('dl-detected-platform');
  const labels = {
    auto: 'AUTO DETECT',
    tiktok: 'TIKTOK NO-WM',
    youtube: 'YOUTUBE MP4',
    ytmp3: 'YOUTUBE MP3',
    instagram: 'INSTAGRAM REELS',
    twitter: 'TWITTER / FB'
  };
  if (badge) badge.textContent = labels[plat] || 'AUTO DETECT';
}

function handleDlInputChange(val) {
  const trimmed = val.trim();
  const badge = document.getElementById('dl-detected-platform');
  if (!trimmed) {
    if (badge && selectedDlPlatform === 'auto') badge.textContent = 'AUTO DETECT';
    return;
  }

  const detected = detectPlatformFromUrl(trimmed);
  const labelMap = {
    tiktok: 'DETECTED: TIKTOK',
    youtube: 'DETECTED: YOUTUBE',
    instagram: 'DETECTED: INSTAGRAM',
    twitter: 'DETECTED: X / FB',
    unknown: 'URL SIAP DIPROSES'
  };
  if (badge && selectedDlPlatform === 'auto') {
    badge.textContent = labelMap[detected];
  }
}

async function pasteDlUrl() {
  try {
    const text = await navigator.clipboard.readText();
    if (text) {
      const input = document.getElementById('dl-url-input');
      input.value = text.trim();
      handleDlInputChange(text);
      showToast('📋 Tautan ditempel dari clipboard');
    } else {
      showToast('⚠️ Clipboard kosong');
    }
  } catch (_) {
    showToast('⚠️ Izinkan akses clipboard atau tempel manual (Ctrl+V)');
  }
}

function clearDlUrl() {
  const input = document.getElementById('dl-url-input');
  const feedback = document.getElementById('dl-feedback');
  const resultCard = document.getElementById('dl-result-card');
  if (input) input.value = '';
  if (feedback) {
    feedback.className = 'dl-feedback';
    feedback.innerHTML = '';
  }
  if (resultCard) {
    resultCard.className = 'dl-result-card';
    resultCard.innerHTML = '';
  }
  handleDlInputChange('');
}

function showDlFeedback(type, message) {
  const feedback = document.getElementById('dl-feedback');
  if (!feedback) return;
  if (type === 'loading') {
    feedback.className = 'dl-feedback loading';
    feedback.innerHTML = `<span class="dl-spinner"></span><span>${message}</span>`;
  } else if (type === 'error') {
    feedback.className = 'dl-feedback error';
    feedback.innerHTML = message;
  } else {
    feedback.className = 'dl-feedback';
    feedback.innerHTML = '';
  }
}

async function fetchTikTokData(url) {
  const endpoint = `${MELVIN_CONFIG.downloader.tikwmEndpoint}?url=${encodeURIComponent(url)}&hd=1`;
  const res = await fetch(endpoint);
  if (!res.ok) throw new Error('Server TikWM tidak merespons.');
  const json = await res.json();
  if (json.code !== 0 || !json.data) {
    throw new Error(json.msg || 'Video TikTok tidak ditemukan atau akun bersifat privat.');
  }

  const d = json.data;
  const links = [];
  if (d.hdplay) links.push({ label: '⬇ Video HD (No WM)', url: d.hdplay, style: 'hd' });
  if (d.play) links.push({ label: '⬇ Video MP4 (No WM)', url: d.play, style: 'video' });
  if (d.music) links.push({ label: '🎵 Audio MP3', url: d.music, style: 'audio' });

  return {
    platform: 'TikTok No-Watermark',
    title: d.title || 'TikTok Video',
    author: d.author?.nickname ? `@${d.author.unique_id} (${d.author.nickname})` : 'TikTok Creator',
    thumbnail: d.cover || d.origin_cover || '',
    duration: d.duration ? `${d.duration} detik` : 'Video',
    links
  };
}

async function fetchCobaltData(url, audioOnly) {
  const endpoints = MELVIN_CONFIG.downloader.cobaltEndpoints || [];
  let lastError = 'API downloader sedang sibuk.';

  for (const apiUrl of endpoints) {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          url: url,
          downloadMode: audioOnly ? 'audio' : 'auto',
          audioFormat: 'mp3',
          videoQuality: '1080'
        })
      });

      const data = await res.json();
      if (data.status === 'error') {
        lastError = data.error?.code || 'Tautan tidak didukung atau video privat.';
        continue;
      }

      const links = [];
      if (data.url) {
        links.push({
          label: audioOnly ? '🎧 Unduh Audio MP3' : '⬇ Unduh Media Sekarang',
          url: data.url,
          style: audioOnly ? 'audio' : 'video'
        });
      } else if (Array.isArray(data.picker)) {
        data.picker.forEach((item, idx) => {
          if (item.url) {
            links.push({
              label: `⬇ Slide / Media #${idx + 1}`,
              url: item.url,
              style: idx === 0 ? 'video' : 'hd'
            });
          }
        });
      }

      if (links.length > 0) {
        const platName = detectPlatformFromUrl(url).toUpperCase();
        return {
          platform: platName === 'UNKNOWN' ? 'Media Stream' : platName,
          title: data.filename || 'Media Siap Diunduh',
          author: audioOnly ? 'Format: Audio MP3' : 'Kualitas: HD / Auto',
          thumbnail: '',
          duration: audioOnly ? 'MP3' : 'MP4',
          links
        };
      }
    } catch (err) {
      lastError = 'Koneksi ke server API terhambat (CORS / Rate Limit).';
    }
  }

  throw new Error(lastError);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function startMediaDownload() {
  const input = document.getElementById('dl-url-input');
  const resultCard = document.getElementById('dl-result-card');
  const submitBtn = document.getElementById('dl-submit-btn');
  const url = (input?.value || '').trim();

  if (!url || !/^https?:\/\//i.test(url)) {
    showDlFeedback('error', '⚠️ Masukkan tautan URL valid yang diawali <strong>https://</strong> terlebih dahulu.');
    return;
  }

  const detected = detectPlatformFromUrl(url);
  const mode = selectedDlPlatform === 'auto' ? detected : selectedDlPlatform;

  resultCard.className = 'dl-result-card';
  resultCard.innerHTML = '';
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';
  showDlFeedback('loading', 'Menghubungkan ke server API & mengekstrak tautan unduhan...');

  try {
    let mediaData;
    if (mode === 'tiktok' || detected === 'tiktok') {
      mediaData = await fetchTikTokData(url);
    } else {
      const isAudio = mode === 'ytmp3';
      mediaData = await fetchCobaltData(url, isAudio);
    }

    showDlFeedback('clear', '');

    const thumbHtml = mediaData.thumbnail
      ? `<img src="${escapeHtml(mediaData.thumbnail)}" alt="Thumbnail" onerror="this.parentElement.innerHTML='<span class=dl-thumb-fallback>▶</span>'" />`
      : `<span class="dl-thumb-fallback">▶</span>`;

    const buttonsHtml = mediaData.links.map(l => `
      <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" download class="dl-link-btn ${l.style}">
        ${escapeHtml(l.label)}
      </a>
    `).join('');

    resultCard.innerHTML = `
      <div class="dl-media-layout">
        <div class="dl-thumb-box">${thumbHtml}</div>
        <div class="dl-media-meta">
          <div class="dl-media-badges">
            <span class="hud-badge-cyan">${escapeHtml(mediaData.platform)}</span>
            <span class="hud-badge-emerald">${escapeHtml(mediaData.duration)}</span>
          </div>
          <div class="dl-media-title">${escapeHtml(mediaData.title)}</div>
          <div class="dl-media-author">${escapeHtml(mediaData.author)}</div>
          <div class="dl-download-links">${buttonsHtml}</div>
        </div>
      </div>
    `;
    resultCard.classList.add('show');
    showToast('✅ Tautan unduhan berhasil dibuat!');
  } catch (err) {
    showDlFeedback(
      'error',
      `❌ <strong>Gagal memproses media:</strong> ${escapeHtml(err.message)}<br/><span style="opacity:0.85;">Tips: Pastikan video tidak dikunci (private) atau coba lagi beberapa saat.</span>`
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
  }
}

function toggleMusic() {
  const audioEl = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-label');

  if (!isMusicPlaying) {
    audioEl.play().then(() => {
      isMusicPlaying = true;
      btn.classList.add('playing');
      label.textContent = 'Musik: ON';
      showToast(`🎵 Memutar: ${MELVIN_CONFIG.musicTitle || 'Musik Latar'}`);
    }).catch(() => {
      showToast('⚠️ Gagal memutar audio. Periksa link file MP3.');
    });
  } else {
    audioEl.pause();
    isMusicPlaying = false;
    btn.classList.remove('playing');
    label.textContent = 'Musik: OFF';
    showToast('🔇 Musik dimatikan');
  }
}

function renderServices(filter) {
  const list = filter === 'all'
    ? MELVIN_CONFIG.services
    : MELVIN_CONFIG.services.filter(item => item.category === filter);

  document.getElementById('services-grid').innerHTML = list.map(srv => {
    const orderUrl = `https://wa.me/${MELVIN_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Halo Melvin, saya ingin memesan layanan: *${srv.title}*`)}`;
    return `
      <div class="service-card">
        <div>
          <div class="service-top">
            <span class="service-tag">${srv.tag}</span>
            <span class="service-price">${srv.price}</span>
          </div>
          <h3>${srv.title}</h3>
          <p>${srv.desc}</p>
        </div>
        <div style="display:flex;gap:8px;">
          <a href="${orderUrl}" target="_blank" rel="noopener" class="btn-primary" style="flex:1;justify-content:center;padding:9px 12px;font-size:0.8rem;">Pesan Sekarang</a>
          <a href="#sec-payment" class="btn-secondary" style="padding:9px 12px;font-size:0.8rem;">Bayar</a>
        </div>
      </div>
    `;
  }).join('');
}

function filterServices(cat, btn) {
  btn.parentElement.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderServices(cat);
}

function normalizeReviewCategory(category) {
  if (category === 'vps') return 'server';
  return category;
}

function renderReviews(filter) {
  const list = filter === 'all'
    ? MELVIN_CONFIG.reviews
    : MELVIN_CONFIG.reviews.filter(r => normalizeReviewCategory(r.category) === filter);

  document.getElementById('reviews-grid').innerHTML = list.map(rev => `
    <div class="review-card">
      <div>
        <div class="review-top">
          <div class="reviewer-meta">
            <div class="reviewer-avatar">${rev.initials}</div>
            <div>
              <div class="reviewer-name">
                <span>${rev.name}</span>
                <span class="verified-buyer">✓ Verified</span>
              </div>
              <div class="review-service-label">${rev.service}</div>
            </div>
          </div>
          <div class="review-stars" title="5.0 dari 5 Bintang">★★★★★</div>
        </div>
        <p class="review-text" style="margin-top:12px;">"${rev.comment}"</p>
      </div>
      <div class="review-footer">
        <span>Rating: 5.0 / 5.0</span>
        <span>${rev.date}</span>
      </div>
    </div>
  `).join('');
}

function filterReviews(cat, btn) {
  btn.parentElement.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderReviews(cat);
}

function switchConsoleTab(tab, btn) {
  document.querySelectorAll('.c-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.console-pane').forEach(p => p.classList.remove('active'));
  document.getElementById('pane-' + tab).classList.add('active');
}

function fillInvoice(code) {
  document.getElementById('invoice-input').value = code;
  checkInvoice();
}

function checkInvoice() {
  const code = document.getElementById('invoice-input').value.trim().toUpperCase();
  const box = document.getElementById('invoice-result');
  if (!code) {
    box.className = 'check-result danger';
    box.innerHTML = '⚠️ Silakan masukkan kode invoice terlebih dahulu.';
    return;
  }
  const data = MELVIN_CONFIG.sampleInvoices[code];
  if (data) {
    box.className = 'check-result success';
    box.innerHTML = `✅ <strong>${code} — ${data.status}</strong><br/>Layanan: ${data.service}<br/>Catatan: ${data.note}`;
  } else {
    box.className = 'check-result danger';
    box.innerHTML = `❌ Kode invoice <strong>${code}</strong> tidak ditemukan. Pastikan penulisan kode sesuai atau hubungi Admin Melvin.`;
  }
}

function verifyContact() {
  const raw = document.getElementById('verify-input').value.trim().toLowerCase().replace(/[\s\-+]/g, '');
  const box = document.getElementById('verify-result');
  if (!raw) {
    box.className = 'check-result danger';
    box.innerHTML = '⚠️ Masukkan nomor WhatsApp, username Telegram/IG, atau nomor rekening yang ingin dicek.';
    return;
  }
  const matched = MELVIN_CONFIG.verifiedEntities.some(item => {
    const clean = item.toLowerCase().replace(/[\s\-+]/g, '');
    return clean === raw || (raw.length >= 6 && clean.includes(raw));
  });
  if (matched) {
    box.className = 'check-result success';
    box.innerHTML = '🛡️ <strong>TERVERIFIKASI ASLI!</strong> Kontak / nomor rekening tersebut terdaftar secara resmi milik <strong>Melvin</strong>.';
  } else {
    box.className = 'check-result danger';
    box.innerHTML = '🚨 <strong>WASPADA!</strong> Kontak atau nomor tersebut <strong>TIDAK TERDAFTAR</strong> di database resmi Melvin. Hindari transfer ke pihak tidak dikenal.';
  }
}

function refreshPing() {
  const nodes = [
    { name: "SG-01 Cloud & Bot Gateway", base: 14 },
    { name: "ID-JKT Core Infrastructure", base: 9 },
    { name: "Panel Pterodactyl Node A", base: 18 },
    { name: "QRIS & Webhook Listener", base: 22 }
  ];
  document.getElementById('ping-grid').innerHTML = nodes.map(n => {
    const ms = n.base + Math.floor(Math.random() * 9);
    return `
      <div class="ping-item">
        <span>🟢 ${n.name}</span>
        <span class="ping-ms">${ms} ms</span>
      </div>
    `;
  }).join('');
}

function updateClock() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  document.getElementById('live-clock').textContent =
    `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} WIB`;
}

function toggleTheme() {
  const isLight = document.documentElement.classList.toggle('light');
  document.getElementById('theme-toggle').textContent = isLight ? '☀️ Terang' : '🌙 Gelap';
}

function setDockActive(el) {
  document.querySelectorAll('.dock-item').forEach(d => d.classList.remove('active'));
  el.classList.add('active');
}

function copyText(text, label) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(`Nomor ${label} berhasil disalin!`));
    return;
  }
  const temp = document.createElement('textarea');
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
  showToast(`Nomor ${label} berhasil disalin!`);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

function openQrModal() {
  document.getElementById('qr-modal').classList.add('open');
}

function closeQrModal() {
  document.getElementById('qr-modal').classList.remove('open');
}

async function downloadQr() {
  const url = MELVIN_CONFIG.qris.imageUrl;
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = 'QRIS-Melvin.jpg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(blobUrl);
    showToast('📥 QRIS berhasil diunduh');
  } catch (_) {
    window.open(url, '_blank', 'noopener');
  }
}

window.addEventListener('DOMContentLoaded', initApp);
