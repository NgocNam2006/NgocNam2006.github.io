(function () {
  const USER = 'NgocNam2006';

  const I18N = {
    vi: {
      nav_projects: 'Dự án nổi bật',
      nav_about: 'Giới thiệu',
      hero_pill: 'Android Modder & Indie Developer',
      hero_title: 'Xin chào, tôi là Ngọc Nam.',
      hero_sub: 'Xây dựng công cụ lập trình AI chạy native trên Android, tùy biến Việt hóa HyperOS và biến điện thoại thành màn hình phụ thông minh cho PC.',
      cta_explore: 'Khám phá 3 dự án chính',
      cta_github: 'Hồ sơ GitHub',
      proj_title: 'Dự án nổi bật',
      proj_desc: 'Tất cả dự án đều là mã nguồn mở, cập nhật liên tục qua GitHub Releases và đồng bộ trạng thái trực tiếp từ GitHub API.',
      p_agy_desc: 'Môi trường lập trình AI tự trị chạy native trên Android không cần PRoot — tích hợp Live Web Preview, Git Checkpoint, File Explorer, Dev Server Hub, UI Studio và cập nhật OTA trong app.',
      p_mon_desc: 'Biến màn hình điện thoại Android thành màn hình phụ siêu nhẹ cho Laptop / PC Windows qua Tailscale — theo dõi thông số hệ thống, điều khiển media hợp nhất, thời tiết và control deck.',
      p_theme_title: 'Việt Hóa Theme HyperOS',
      p_theme_desc: 'Thư viện Theme Việt hóa chính thức và kênh phát hành cập nhật OTA cho hệ điều hành Xiaomi HyperOS — giữ nguyên thẩm mỹ gốc với ngôn ngữ tiếng Việt tự nhiên, gọn gàng.',
      btn_landing: 'Trang giới thiệu',
      btn_release: 'Tải bản mới nhất',
      btn_view_repo: 'Xem dự án',
      about_title: 'Tập trung vào trải nghiệm di động thực tế',
      about_desc: 'Các dự án được xây dựng xoay quanh nhu cầu thực tế trên thiết bị Android: tối ưu hiệu năng chạy native, giao diện gọn đẹp theo phong cách HyperOS, dễ sử dụng cho người mới và tự động hóa hoàn toàn quy trình build/phát hành bằng GitHub Actions.',
      stat_focus: 'Lĩnh vực chính',
      stat_focus_val: 'Android Mod, HyperOS, AI Tooling',
      stat_repos: 'Kho công khai',
      stat_stars: 'Tổng lượt sao'
    },
    en: {
      nav_projects: 'Projects',
      nav_about: 'About',
      hero_pill: 'Android Modder & Indie Developer',
      hero_title: "Hi, I'm Ngoc Nam.",
      hero_sub: 'Building native Android AI coding environments, HyperOS Vietnamese theme localization, and lightweight Android secondary-display tools for PC.',
      cta_explore: 'Explore 3 Featured Projects',
      cta_github: 'GitHub Profile',
      proj_title: 'Featured Projects',
      proj_desc: 'Open-source Android & desktop utilities continuously delivered via GitHub Releases and synced live from the GitHub API.',
      p_agy_desc: 'Autonomous AI coding environment running natively on Android ARM64 without PRoot — featuring Live Web Preview, Git Checkpoint, File Explorer, Dev Server Hub, UI Studio, and in-app OTA.',
      p_mon_desc: 'Turn your Android phone into a lightweight secondary screen & control deck for Windows PC over Tailscale — system monitor, unified media controls, and weather.',
      p_theme_title: 'HyperOS Theme Localization (VI)',
      p_theme_desc: 'Official Vietnamese-localized theme library and OTA release channel for Xiaomi HyperOS — preserving original aesthetics with clean Vietnamese typography.',
      btn_landing: 'Landing Page',
      btn_release: 'Latest Release',
      btn_view_repo: 'View Project',
      about_title: 'Focused on practical mobile craftsmanship',
      about_desc: 'Every project targets real-world Android workflows: bare-metal native performance, clean HyperOS-inspired UI, beginner-friendly design, and fully automated GitHub Actions CI/CD.',
      stat_focus: 'Core Focus',
      stat_focus_val: 'Android Mod, HyperOS, AI Tooling',
      stat_repos: 'Public Repos',
      stat_stars: 'Total Stars'
    }
  };

  let currentLang = localStorage.getItem('nn_lang') || 'vi';
  let currentTheme = localStorage.getItem('nn_theme') || 'dark';

  const htmlEl = document.documentElement;
  const headerEl = document.getElementById('siteHeader');
  const langBtn = document.getElementById('langToggle');
  const themeBtn = document.getElementById('themeToggle');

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
  }

  themeBtn.addEventListener('click', function () {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  langBtn.addEventListener('click', function () {
    applyLang(currentLang === 'vi' ? 'en' : 'vi');
  });

  window.addEventListener('scroll', function () {
    headerEl.classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  applyTheme(currentTheme);
  applyLang(currentLang);

  // Sync live stats & latest release tags from GitHub API (cache: no-store)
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
        const metaEl = document.getElementById('meta-' + repo.name);
        if (metaEl) {
          const parts = [];
          if (repo.language) parts.push(repo.language);
          parts.push('★ ' + (repo.stargazers_count || 0));
          metaEl.textContent = parts.join(' • ');
        }
      });
      const statRepos = document.getElementById('statRepos');
      const statStars = document.getElementById('statStars');
      if (statRepos) statRepos.textContent = repos.length + ' repositories';
      if (statStars) statStars.textContent = '★ ' + totalStars;
    })
    .catch(function () {});

  // Hydrate latest agy_mod version tag on the download button
  fetch('https://api.github.com/repos/' + USER + '/agy_mod/releases/latest', {
    cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel || !rel.tag_name) return;
      const m = rel.tag_name.match(/v([0-9.]+)/);
      const ver = m ? 'v' + m[1] : rel.tag_name;
      const btn = document.getElementById('rel-agy_mod');
      if (btn) btn.textContent = (currentLang === 'vi' ? 'Tải ' : 'Download ') + ver;
    })
    .catch(function () {});
})();
