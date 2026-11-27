// 1. Time-based greeting
const greetingEl = document.getElementById('greeting');
const hour = new Date().getHours();
const timeText = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
greetingEl.textContent = `${timeText}! Welcome to my portfolio.`;

// 2. Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// 3. Photo & Resume modals
const openModal = (id) => document.getElementById(id).classList.add('open');
const closeModal = (id) => document.getElementById(id).classList.remove('open');

document.getElementById('profile-img').addEventListener('click', () => openModal('photo-modal'));
document.getElementById('open-resume').addEventListener('click', () => openModal('resume-modal'));

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});

document.querySelectorAll('.modal').forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
});

// 4. Contact form validation & Web3Forms email delivery
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  formStatus.className = 'form-status';

  if (!name || !email || !message) {
    formStatus.classList.add('error');
    formStatus.textContent = 'Please fill out all fields.';
    return;
  }

  if (!emailRegex.test(email)) {
    formStatus.classList.add('error');
    formStatus.textContent = 'Please enter a valid email address.';
    return;
  }

  formStatus.textContent = 'Sending...';

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: new FormData(contactForm)
    });
    const data = await res.json();

    if (data.success) {
      formStatus.classList.add('success');
      formStatus.textContent = `Thanks ${name}! Your message has been sent to Adarsh.`;
      contactForm.reset();
    } else {
      formStatus.classList.add('error');
      formStatus.textContent = 'Could not send message. Please try again.';
    }
  } catch {
    formStatus.classList.add('error');
    formStatus.textContent = 'Network error. Please check your connection.';
  }
});