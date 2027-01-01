(function () {
  const USER = 'NgocNam2006';

  const I18N = {
    vi: {
      brand_title: 'Giới Thiệu Về Tôi & Dự Án',
      nav_about: 'Về tôi',
      nav_projects: 'Dự án',
      nav_donate: 'Donate',
      profile_role: 'Android Modder • Việt hóa HyperOS • Indie Dev',
      profile_bio: 'Xin chào! Mình là Ngọc Nam (Tsuka), sinh sống tại Gia Lai. Mình thích mày mò hệ thống Android, tùy biến giao diện HyperOS và xây dựng các công cụ tiện ích mã nguồn mở chạy mượt trực tiếp trên điện thoại.',
      info_kicker: 'Thông tin cá nhân',
      lbl_name: 'Họ và tên',
      lbl_nick: 'Biệt danh',
      val_name_short: 'Hồ Ngọc Nam',
      val_name_full: 'Hồ Ngọc Nam (Tsuka)',
      lbl_dob: 'Sinh nhật',
      lbl_loc: 'Sống tại',
      val_loc: 'Gia Lai, Việt Nam 🇻🇳',
      loc_note: '(Bình Định cũ)',
      footer_copy: '© 2026 Hồ Ngọc Nam (Tsuka) • Gia Lai, Việt Nam 🇻🇳',
      proj_heading: 'Dự án đang phát triển',
      proj_sub: '5 dự án chính — tất cả đều có trang giới thiệu riêng và cập nhật liên tục trên GitHub.',
      p_agy_desc: 'Môi trường lập trình AI tự trị chạy native trên Android không cần PRoot — Live Web Preview, Git Checkpoint, File Explorer, Dev Server Hub, UI Studio & OTA trong app.',
      p_fire_desc: 'Trình duyệt web mã nguồn mở cho Android viết 100% bằng Rust (0% Kotlin/Java) — nhân trình duyệt độc lập, giao diện Neo-Tokyo Cyber, bảo vệ quyền riêng tư, dịch thuật & cập nhật OTA.',
      p_info_desc: 'Ứng dụng giám sát phần cứng Android Native (Kotlin & Compose) phong cách Dark Bento 2.0 — kiểm tra ROM/Bootloader TEE, Inspector Máy cũ 7 bước, Charging Curve Lab, Stress Test, Game Space & 10 Widget.',
      p_mon_desc: 'Biến màn hình điện thoại thành màn hình phụ & bảng điều khiển cho Laptop/PC Windows qua Tailscale — theo dõi hiệu năng máy, điều khiển media và thời tiết.',
      p_theme_tag: 'HyperOS • Việt Hóa',
      p_theme_title: 'Việt Hóa Theme HyperOS',
      p_theme_desc: 'Thư viện Theme Việt hóa chính thức và kênh phát hành OTA cho Xiaomi HyperOS — giữ nguyên thiết kế gốc với font chữ và ngôn ngữ tiếng Việt tinh gọn.',
      btn_site: 'Trang giới thiệu',
      donate_title: 'Ủng hộ mình một ly cà phê',
      donate_desc: 'Nếu các bản mod, theme Việt hóa hoặc công cụ của mình giúp ích cho bạn, bạn có thể quét mã QR MoMo bên cạnh để tiếp thêm động lực cho các bản cập nhật tiếp theo. Cảm ơn bạn rất nhiều!',
      donate_to: 'Người nhận:',
      donate_zoom: 'Phóng to mã QR',
      donate_dl: 'Tải ảnh QR'
    },
    en: {
      brand_title: 'About Me & Projects',
      nav_about: 'About Me',
      nav_projects: 'Projects',
      nav_donate: 'Donate',
      profile_role: 'Android Modder • HyperOS Localization • Indie Dev',
      profile_bio: "Hi! I'm Ho Ngoc Nam (Tsuka) from Gia Lai, Vietnam. I enjoy Android system modding, HyperOS theme localization, and building fast, open-source developer utilities directly on mobile.",
      info_kicker: 'Personal Info',
      lbl_name: 'Full name',
      lbl_nick: 'Nickname',
      val_name_short: 'Ho Ngoc Nam',
      val_name_full: 'Ho Ngoc Nam (Tsuka)',
      lbl_dob: 'Birthday',
      lbl_loc: 'Location',
      val_loc: 'Gia Lai, Vietnam 🇻🇳',
      loc_note: '(formerly Binh Dinh)',
      footer_copy: '© 2026 Ho Ngoc Nam (Tsuka) • Gia Lai, Vietnam 🇻🇳',
      proj_heading: 'Featured Projects',
      proj_sub: '5 main projects — each with its own dedicated landing page and live GitHub Releases.',
      p_agy_desc: 'Autonomous AI coding environment running natively on Android ARM64 without PRoot — Live Web Preview, Git Checkpoint, File Explorer, Dev Server Hub, UI Studio & in-app OTA.',
      p_fire_desc: '100% Rust open-source Android browser (0% Kotlin/Java) — independent Rust web engine, Neo-Tokyo Cyber UI, built-in privacy protection, translation & in-app OTA updates.',
      p_info_desc: 'Native Android hardware & telemetry app built with Kotlin, Jetpack Compose & Glance (Dark Bento 2.0) — ROM/Bootloader TEE checks, 7-step Used-Phone Inspector, Charging Curve Lab, Stress Test, Game Space & 10 Home Widgets.',
      p_mon_desc: 'Turn your Android phone into a lightweight secondary screen & control deck for Windows PC over Tailscale — live system monitor, media controller, and weather.',
      p_theme_tag: 'HyperOS • Vietnamese',
      p_theme_title: 'HyperOS Theme Localization',
      p_theme_desc: 'Official Vietnamese-localized theme library and OTA channel for Xiaomi HyperOS — preserving original aesthetics with crisp Vietnamese typography.',
      btn_site: 'Landing Page',
      donate_title: 'Buy me a coffee',
      donate_desc: 'If my mods, localized HyperOS themes, or utilities have been helpful to you, feel free to scan the MoMo / VietQR code to support future updates. Thank you so much!',
      donate_to: 'Recipient:',
      donate_zoom: 'Enlarge QR',
      donate_dl: 'Download QR'
    }
  };

  let currentLang = localStorage.getItem('nn_lang') || 'vi';
  let currentTheme = localStorage.getItem('nn_theme') || 'dark';

  const htmlEl = document.documentElement;
  const langBtn = document.getElementById('langToggle');
  const themeBtn = document.getElementById('themeToggle');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyDiscordBtn = document.getElementById('copyDiscordBtn');
  const discordSub = document.getElementById('discordSub');
  const qrModal = document.getElementById('qrModal');
  const qrCloseBtn = document.getElementById('qrCloseBtn');
  const openQrModalBtn = document.getElementById('openQrModalBtn');
  const qrThumbBtn = document.getElementById('qrThumbBtn');

  function applyTheme(t) {
    currentTheme = t === 'light' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', currentTheme);
    themeBtn.textContent = currentTheme === 'dark' ? '☀' : '☾';
    localStorage.setItem('nn_theme', currentTheme);
  }

  function applyLang(l) {
    currentLang = l === 'en' ? 'en' : 'vi';
    htmlEl.lang = currentLang;
    langBtn.textContent = currentLang === 'vi' ? 'EN' : 'VI';
    localStorage.setItem('nn_lang', currentLang);
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    if (dict.brand_title) document.title = dict.brand_title;
  }

  themeBtn.addEventListener('click', function () {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  langBtn.addEventListener('click', function () {
    applyLang(currentLang === 'vi' ? 'en' : 'vi');
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText('hnn.inf.77@gmail.com').then(function () {
          copyEmailBtn.textContent = currentLang === 'vi' ? 'Đã copy! ✓' : 'Copied! ✓';
          setTimeout(function () { copyEmailBtn.textContent = 'hnn.inf.77@gmail.com ❐'; }, 1600);
        });
      }
    });
  }

  if (copyDiscordBtn && discordSub) {
    copyDiscordBtn.addEventListener('click', function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText('@ngocnamm_2006').then(function () {
          discordSub.textContent = currentLang === 'vi' ? 'Đã copy! ✓' : 'Copied! ✓';
          setTimeout(function () { discordSub.textContent = '@ngocnamm_2006'; }, 1600);
        });
      }
    });
  }

  function openModal() { if (qrModal) qrModal.hidden = false; }
  function closeModal() { if (qrModal) qrModal.hidden = true; }
  if (openQrModalBtn) openQrModalBtn.addEventListener('click', openModal);
  if (qrThumbBtn) qrThumbBtn.addEventListener('click', openModal);
  if (qrCloseBtn) qrCloseBtn.addEventListener('click', closeModal);
  if (qrModal) {
    qrModal.addEventListener('click', function (e) {
      if (e.target === qrModal) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  applyTheme(currentTheme);
  applyLang(currentLang);

  // Sync live GitHub repo stats (cache: no-store)
  fetch('https://api.github.com/users/' + USER + '/repos?per_page=30', {
    cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (repos) {
      if (!Array.isArray(repos)) return;
      let totalStars = 0;
      repos.forEach(function (repo) {
        totalStars += (repo.stargazers_count || 0);
        const metaEl = document.getElementById('meta-' + repo.name) || document.getElementById('meta-' + repo.name.toLowerCase());
        if (metaEl) {
          metaEl.textContent = '★ ' + (repo.stargazers_count || 0);
        }
      });
      const sumEl = document.getElementById('ghSummary');
      if (sumEl) sumEl.textContent = repos.length + ' repos • ★ ' + totalStars;
    })
    .catch(function () {});

  // Show latest agy_mod release tag live
  fetch('https://api.github.com/repos/' + USER + '/agy_mod/releases/latest', {
    cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel || !rel.tag_name) return;
      const m = rel.tag_name.match(/v([0-9.]+)/);
      const ver = m ? 'v' + m[1] : rel.tag_name;
      const metaEl = document.getElementById('meta-agy_mod');
      if (metaEl) metaEl.textContent = ver + ' • ' + (metaEl.textContent.indexOf('★') !== -1 ? metaEl.textContent : 'Latest');
    })
    .catch(function () {});
})();
