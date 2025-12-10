import { getData, saveData, resetData, generateId } from './data.js';

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

const loginSection = document.getElementById('login-panel');
const dashboardSection = document.getElementById('dashboard');
const loginForm = document.getElementById('login-form');
const logoutButton = document.getElementById('logout-btn');
const resetButton = document.getElementById('reset-btn');

let currentData = getData();

function setSession(loggedIn) {
  localStorage.setItem('adminLoggedIn', loggedIn ? 'true' : 'false');
}

function isLoggedIn() {
  return localStorage.getItem('adminLoggedIn') === 'true';
}

function switchView() {
  if (isLoggedIn()) {
    loginSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
    hydrateForms();
    renderTables();
  } else {
    loginSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
  }
}

function hydrateForms() {
  document.getElementById('school-name').value = currentData.school.name;
  document.getElementById('school-motto').value = currentData.school.motto;
  document.getElementById('school-principal').value = currentData.school.principal;
  document.getElementById('school-address').value = currentData.school.address;
  document.getElementById('school-phone').value = currentData.school.phone;
  document.getElementById('school-email').value = currentData.school.email;
  document.getElementById('school-about').value = currentData.school.about;

  document.getElementById('hero-title').value = currentData.hero.title;
  document.getElementById('hero-subtitle').value = currentData.hero.subtitle;
  document.getElementById('hero-cta-text').value = currentData.hero.ctaText;
  document.getElementById('hero-cta-link').value = currentData.hero.ctaLink;
  document.getElementById('hero-highlights').value = currentData.hero.highlights
    .map((item) => `${item.value}|${item.label}`)
    .join('\n');
}

function renderTables() {
  renderPrograms();
  renderNews();
  renderTestimonials();
}

function renderPrograms() {
  const tbody = document.getElementById('programs-body');
  tbody.innerHTML = '';

  currentData.programs.forEach((program) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <strong>${program.name}</strong>
        <div class="muted">Level: ${program.level}</div>
      </td>
      <td>${program.description}</td>
      <td class="action-cell">
        <button class="button ghost" data-edit-program="${program.id}">Edit</button>
        <button class="button danger ghost" data-delete-program="${program.id}">Hapus</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function renderNews() {
  const tbody = document.getElementById('news-body');
  tbody.innerHTML = '';

  currentData.news
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .forEach((item) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <strong>${item.title}</strong>
          <div class="muted">${item.category} • ${item.date}</div>
        </td>
        <td>${item.summary}</td>
        <td class="action-cell">
          <button class="button ghost" data-edit-news="${item.id}">Edit</button>
          <button class="button danger ghost" data-delete-news="${item.id}">Hapus</button>
        </td>
      `;
      tbody.appendChild(row);
    });
}

function renderTestimonials() {
  const tbody = document.getElementById('testimonials-body');
  tbody.innerHTML = '';

  currentData.testimonials.forEach((item) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <strong>${item.name}</strong>
      </td>
      <td>${item.text}</td>
      <td class="action-cell">
        <button class="button ghost" data-edit-testimonial="${item.id}">Edit</button>
        <button class="button danger ghost" data-delete-testimonial="${item.id}">Hapus</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function attachFormEvents() {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === ADMIN_USER && password === ADMIN_PASS) {
      setSession(true);
      switchView();
    } else {
      alert('Kredensial salah. Gunakan admin / admin123.');
    }
  });

  logoutButton.addEventListener('click', () => {
    setSession(false);
    switchView();
  });

  resetButton.addEventListener('click', () => {
    if (confirm('Kembalikan semua konten ke data bawaan?')) {
      resetData();
      currentData = getData();
      switchView();
    }
  });

  document.getElementById('school-form').addEventListener('submit', (event) => {
    event.preventDefault();
    currentData.school = {
      name: document.getElementById('school-name').value,
      motto: document.getElementById('school-motto').value,
      principal: document.getElementById('school-principal').value,
      address: document.getElementById('school-address').value,
      phone: document.getElementById('school-phone').value,
      email: document.getElementById('school-email').value,
      about: document.getElementById('school-about').value
    };
    saveData(currentData);
    alert('Profil sekolah diperbarui.');
  });

  document.getElementById('hero-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const highlights = document
      .getElementById('hero-highlights')
      .value.split('\n')
      .map((row) => row.trim())
      .filter(Boolean)
      .map((row) => {
        const [value, label] = row.split('|');
        return {
          id: generateId('highlight'),
          value: Number(value) || 0,
          label: label?.trim() || ''
        };
      });

    currentData.hero = {
      title: document.getElementById('hero-title').value,
      subtitle: document.getElementById('hero-subtitle').value,
      ctaText: document.getElementById('hero-cta-text').value,
      ctaLink: document.getElementById('hero-cta-link').value,
      highlights
    };

    saveData(currentData);
    alert('Hero diperbarui.');
  });

  document.getElementById('program-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const id = document.getElementById('program-id').value;
    const payload = {
      id: id || generateId('prog'),
      name: document.getElementById('program-name').value,
      level: document.getElementById('program-level').value,
      description: document.getElementById('program-description').value
    };

    const existingIndex = currentData.programs.findIndex((p) => p.id === id);
    if (existingIndex >= 0) {
      currentData.programs[existingIndex] = payload;
    } else {
      currentData.programs.push(payload);
    }

    saveData(currentData);
    renderPrograms();
    event.target.reset();
  });

  document.getElementById('news-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const id = document.getElementById('news-id').value;
    const payload = {
      id: id || generateId('news'),
      title: document.getElementById('news-title').value,
      date: document.getElementById('news-date').value,
      category: document.getElementById('news-category').value,
      summary: document.getElementById('news-summary').value
    };

    const existingIndex = currentData.news.findIndex((item) => item.id === id);
    if (existingIndex >= 0) {
      currentData.news[existingIndex] = payload;
    } else {
      currentData.news.push(payload);
    }

    saveData(currentData);
    renderNews();
    event.target.reset();
  });

  document.getElementById('testimonial-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const id = document.getElementById('testimonial-id').value;
    const payload = {
      id: id || generateId('testi'),
      name: document.getElementById('testimonial-name').value,
      text: document.getElementById('testimonial-text').value
    };

    const existingIndex = currentData.testimonials.findIndex((item) => item.id === id);
    if (existingIndex >= 0) {
      currentData.testimonials[existingIndex] = payload;
    } else {
      currentData.testimonials.push(payload);
    }

    saveData(currentData);
    renderTestimonials();
    event.target.reset();
  });

  document.body.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const programId = target.getAttribute('data-edit-program');
    const deleteProgramId = target.getAttribute('data-delete-program');
    const newsId = target.getAttribute('data-edit-news');
    const deleteNewsId = target.getAttribute('data-delete-news');
    const testimonialId = target.getAttribute('data-edit-testimonial');
    const deleteTestimonialId = target.getAttribute('data-delete-testimonial');

    if (programId) {
      const program = currentData.programs.find((p) => p.id === programId);
      document.getElementById('program-id').value = program.id;
      document.getElementById('program-name').value = program.name;
      document.getElementById('program-level').value = program.level;
      document.getElementById('program-description').value = program.description;
      document.getElementById('program-name').focus();
    }

    if (deleteProgramId) {
      currentData.programs = currentData.programs.filter((p) => p.id !== deleteProgramId);
      saveData(currentData);
      renderPrograms();
    }

    if (newsId) {
      const news = currentData.news.find((item) => item.id === newsId);
      document.getElementById('news-id').value = news.id;
      document.getElementById('news-title').value = news.title;
      document.getElementById('news-date').value = news.date;
      document.getElementById('news-category').value = news.category;
      document.getElementById('news-summary').value = news.summary;
      document.getElementById('news-title').focus();
    }

    if (deleteNewsId) {
      currentData.news = currentData.news.filter((item) => item.id !== deleteNewsId);
      saveData(currentData);
      renderNews();
    }

    if (testimonialId) {
      const testi = currentData.testimonials.find((item) => item.id === testimonialId);
      document.getElementById('testimonial-id').value = testi.id;
      document.getElementById('testimonial-name').value = testi.name;
      document.getElementById('testimonial-text').value = testi.text;
      document.getElementById('testimonial-name').focus();
    }

    if (deleteTestimonialId) {
      currentData.testimonials = currentData.testimonials.filter((item) => item.id !== deleteTestimonialId);
      saveData(currentData);
      renderTestimonials();
    }
  });
}

switchView();
attachFormEvents();
