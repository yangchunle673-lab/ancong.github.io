const routes = [
  { key: "home", label: "Homepage", href: "index.html" },
  { key: "publications", label: "Publications", href: "publications.html" },
  { key: "talks", label: "Talks", href: "talks.html" },
  { key: "teaching", label: "Teaching", href: "teaching.html" },
  { key: "portfolio", label: "Portfolio", href: "portfolio.html" },
  { key: "blog", label: "Blog Posts", href: "blog.html" },
  { key: "cv", label: "CV", href: "cv.html" }
];

const profile = {
  name: "Chunle Yang/Charlie Yang",
  tagline: "Paradise Lost",
  role: "Undergraduate Student, School of Foreign Languages, ZheJiang GongShang University",
  location: "HangZhou, China",
  organization: "ZheJiang GongShang University",
  website:"",
  email: "mailto:yangchunle673@gmail.com",
  github:"",
  youtube:"https://www.youtube.com/feed/you",
  rednote: "https://www.xiaohongshu.com/user/profile/656f0a22000000002003420d"
};

const icons = {
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Z"/><path d="m19.4 15 .2 2.2-2 2-2.2-.2a8.8 8.8 0 0 1-1.6.7L12.5 22h-2.8l-.7-2.3a8.8 8.8 0 0 1-1.6-.7l-2.2.2-2-2 .2-2.2a8.8 8.8 0 0 1-.7-1.6L.5 12.5V9.7l2.2-.7c.2-.6.4-1.1.7-1.6l-.2-2.2 2-2 2.2.2c.5-.3 1-.5 1.6-.7L9.7.5h2.8l.7 2.2c.6.2 1.1.4 1.6.7l2.2-.2 2 2-.2 2.2c.3.5.5 1 .7 1.6l2.2.7v2.8l-2.3.7c-.2.6-.4 1.1-.7 1.6Z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  location: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>',
  university: '<svg viewBox="0 0 24 24"><path d="M12 3 2 8v2h20V8L12 3ZM4 11v7H2v2h20v-2h-2v-7h-3v7h-3v-7h-4v7H7v-7H4Z"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none"><path d="M10.5 13.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.1 1.1" stroke-width="3" stroke-linecap="round"/><path d="M13.5 10.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.1-1.1" stroke-width="3" stroke-linecap="round"/></svg>',
  email: '<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 8 8-6H4l8 6Zm0 2.5L4 9.5V17h16V9.5l-8 6Z"/></svg>',
  github: '<svg viewBox="0 0 24 24"><path d="M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 .1.8 2.1 3.4 1.5.1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.2 11.2 0 0 1 6 0C17 3.5 18 3.8 18 3.8c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2V22c0 .4.2.7.8.6A11.2 11.2 0 0 0 12 .8Z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31.6 31.6 0 0 0 .5 12c0 1.6.2 3.2.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.3-1.6.5-3.2.5-4.8 0-1.6-.2-3.2-.5-4.8ZM9.7 15.2V8.8l6 3.2-6 3.2Z"/></svg>'
};

const pages = {
  home: `
    <section class="section">
      <h2>About me</h2>
      <p class="lead">Hi~ I am an undergraduate student who enrolled in 2023 at the School of Foreign Languages, Zhejiang Gongshang University. My current research focuses on Marketing and Public Relations.</p>
      <ul>
        <li>Email: 2638982779@qq.com</li>
        <li>Gmail: yangchunle673@gmail.com</li>
        <li>Tel: (+86) 17858414180 (WeChat Account linked to my phone number)</li>
      </ul>
    </section>
    <section class="section">
      <h2>Related Research</h2>
      <ul>
        <li>To be continued.</li>
      </ul>
    </section>
    <section class="section">
      <h2>Internship Experience</h2>
      <ul>
      <li>2026.04-Now： <img src="manycore.png" alt="群核科技"width="100"> based in HangZhou, Zhejiang Province, China. <em>Growth & Operations Intern</em></li>
      <li>2025.09-2026.01: <img src="hailiang.png" alt="海亮集团"width="120"> based in HangZhou, Zhejiang Province, China. <em>Social Media Operations Intern</em></li>
        <li>2025.05-2025.09: <img src="iflytek.png" alt="科大讯飞"width="120"> based in HangZhou, Zhejiang Province, China. <em>  Data Resource Engineer</em></li>
      </ul>
    </section>
    <section class="section">
      <h2>Personal Project</h2>
      <ul>
        <li>Wait for tomorrow...</li>
      </ul>
    </section>`,
  publications: `
    <section class="section">
      <h2>Publications</h2>
      <ul class="compact-list">
        <li><span class="paper-title">CHAI: Captioning High-density Activities in Long-form Videos.</span><br><span class="meta">Shihang Zhu, Jianxin Wu. CVPR 2026 Highlight.</span></li>
        <li><span class="paper-title">Efficient Visual Reasoning with Compact Multimodal Models.</span><br><span class="meta">Manuscript in preparation, 2026.</span></li>
      </ul>
    </section>
    <section class="section">
      <h2>Preprints</h2>
      <ul><li>Selected preprints and technical reports will be updated here.</li></ul>
    </section>`,
  talks: `
    <section class="section">
      <h2>Talks</h2>
      <ul class="compact-list">
        <li>2026.04: <span class="talk-title">Model Quantization in Production Vision Systems</span>, Huawei Research Intern Seminar.</li>
        <li>2025.11: <span class="talk-title">Multimodal Document QA for Financial Reports</span>, NJUAI Student Research Forum.</li>
      </ul>
    </section>`,
  teaching: `
    <section class="section">
      <h2>Teaching</h2>
      <ul class="compact-list">
        <li>2026 Spring: Teaching assistant, Introduction to Machine Learning, Nanjing University.</li>
        <li>2025 Fall: Study group organizer, Computer Vision Reading Seminar.</li>
      </ul>
    </section>`,
  portfolio: `
    <section class="section">
      <h2>Portfolio</h2>
      <ul class="compact-list">
        <li><a class="project-title" href="#">NJU GPA Assessor</a> An open-source GPA calculator for NJUAI students, supporting scholarship, recommendation, and graduation evaluation scenarios.</li>
        <li><a class="project-title" href="#">VisionQASystem</a> A multimodal financial document retrieval and visual question answering system.</li>
        <li><a class="project-title" href="#">Personal Academic Homepage</a> A clean multi-page profile site inspired by academic website layouts.</li>
      </ul>
    </section>`,
  blog: `
    <section class="section">
      <h2>Blog Posts</h2>
      <ul class="compact-list">
        <li>2026.05: Notes on building a GPA assessment tool for real academic workflows.</li>
        <li>2026.03: A beginner-friendly walkthrough of model quantization.</li>
        <li>2025.12: Reading list for multimodal document understanding.</li>
      </ul>
    </section>`,
  cv: `
    <section class="section">
      <h2>CV</h2>
      <p class="lead">Undergraduate student at the School of Artificial Intelligence, Nanjing University, interested in Machine Learning, Computer Vision, and Multimodal Understanding.</p>
      <h3>Education</h3>
      <ul><li>2023 - Present: B.Eng. candidate, School of Artificial Intelligence, Nanjing University.</li></ul>
      <h3>Experience</h3>
      <ul><li>2026.01 - 2026.04: Research intern, Huawei, Hangzhou.</li></ul>
      <div class="cv-actions"><a class="button-link" href="#">Download CV</a><a class="button-link" href="mailto:231300027@smail.nju.edu.cn">Contact Me</a></div>
    </section>`
};

function renderNav(activePage) {
  return `
    <header class="site-header">
      <div class="nav-shell">
        <nav class="nav-links" data-nav-links aria-label="Primary navigation">
          ${routes.map(route => `<a href="${route.href}" ${route.key === activePage ? 'aria-current="page"' : ""}>${route.label}</a>`).join("")}
        </nav>
        <div class="nav-actions">
          <button class="icon-button" type="button" data-theme-toggle aria-label="Toggle theme">${icons.gear}</button>
          <button class="icon-button menu-button" type="button" data-menu-toggle aria-label="Open menu" aria-expanded="false">${icons.menu}</button>
        </div>
      </div>
    </header>`;
}

function renderProfile() {
  return `
    <aside class="profile" aria-label="Profile">
      <div class="profile-inner">
        <div class="avatar-wrap"><img src="assets/avatar.png" alt="${profile.name}"></div>
        <h1>${profile.name}</h1>
        <p class="tagline">${profile.tagline}</p>
        <p class="role">${profile.role}</p>
        <ul class="profile-links">
          <li><span>${icons.location}<span>${profile.location}</span></span></li>
          <li><span>${icons.university}<span>${profile.organization}</span></span></li>
          <li><a href="${profile.website}">${icons.link}<span>Website</span></a></li>
          <li><a href="${profile.email}">${icons.email}<span>Email</span></a></li>
          <li><a href="${profile.github}">${icons.github}<span>GitHub</span></a></li>
          <li><a href="${profile.youtube}" class="youtube-icon">${icons.youtube}<span>YouTube</span></a></li>
          <li><a href="${profile.rednote}"><span class="rednote-icon">RED</span><span>RedNote</span></a></li>
        </ul>
      </div>
    </aside>`;
}

function renderPage() {
  const app = document.querySelector("#app");
  const activePage = document.body.dataset.page || "home";
  const title = routes.find(route => route.key === activePage)?.label || "Homepage";
  document.title = `${title} | ${profile.name}`;
  app.innerHTML = `${renderNav(activePage)}<main class="page-shell">${renderProfile()}<article class="content">${pages[activePage] || pages.home}</article></main>`;
}

function setupInteractions() {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    root.dataset.theme = "dark";
  }

  const themeToggle = document.querySelector("[data-theme-toggle]");
  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    if (nextTheme === "dark") {
      root.dataset.theme = "dark";
      localStorage.setItem("theme", "dark");
    } else {
      root.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    }
  });

  const menuButton = document.querySelector("[data-menu-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  menuButton?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

renderPage();
setupInteractions();

