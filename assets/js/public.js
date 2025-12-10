import { getData } from './data.js';

const data = getData();

document.getElementById('school-name-display').textContent = data.school.name;
document.getElementById('school-motto').textContent = data.school.motto;
document.getElementById('principal-name').textContent = data.school.principal;
document.getElementById('school-about').textContent = data.school.about;

const statsContainer = document.getElementById('hero-stats');
statsContainer.innerHTML = '';
data.hero.highlights.forEach((item) => {
  const stat = document.createElement('div');
  stat.className = 'stat';
  stat.innerHTML = `<div class="stat-number">${item.value}</div><div class="stat-label">${item.label}</div>`;
  statsContainer.appendChild(stat);
});

document.getElementById('hero-title').textContent = data.hero.title;
document.getElementById('hero-subtitle').textContent = data.hero.subtitle;
const ctaButton = document.getElementById('hero-cta');
ctaButton.textContent = data.hero.ctaText;
ctaButton.href = data.hero.ctaLink;

const programList = document.getElementById('program-list');
programList.innerHTML = '';
data.programs.forEach((program) => {
  const item = document.createElement('article');
  item.className = 'card';
  item.innerHTML = `
    <div class="card-header">
      <h3>${program.name}</h3>
      <span class="badge">${program.level}</span>
    </div>
    <p>${program.description}</p>
  `;
  programList.appendChild(item);
});

const newsList = document.getElementById('news-list');
newsList.innerHTML = '';
data.news
  .slice()
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-header">
        <h3>${item.title}</h3>
        <span class="badge ghost">${item.category}</span>
      </div>
      <p class="muted">${item.date}</p>
      <p>${item.summary}</p>
    `;
    newsList.appendChild(card);
  });

const testimonialList = document.getElementById('testimonial-list');
testimonialList.innerHTML = '';
data.testimonials.forEach((item) => {
  const card = document.createElement('article');
  card.className = 'card quote';
  card.innerHTML = `
    <p>“${item.text}”</p>
    <div class="muted">— ${item.name}</div>
  `;
  testimonialList.appendChild(card);
});

document.getElementById('address').textContent = data.school.address;
document.getElementById('phone').textContent = data.school.phone;
document.getElementById('email').textContent = data.school.email;
document.getElementById('contact-banner').textContent = data.school.name;
