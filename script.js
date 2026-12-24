const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxMessage = document.querySelector('#lightbox-message');
const isEnglish = document.documentElement.lang.toLowerCase().startsWith('en');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen
    ? (isEnglish ? 'Close menu' : 'Fechar menu')
    : (isEnglish ? 'Open menu' : 'Abrir menu'));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

function openLightbox(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt || 'Imagem ampliada';
  lightboxMessage.textContent = '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}

document.querySelector('#photo-open').addEventListener('click', () => {
  const photo = document.querySelector('.photo-frame img');
  if (photo.complete && photo.naturalWidth > 0) openLightbox(photo.src, photo.alt);
  else {
    lightboxMessage.textContent = isEnglish
      ? 'Add your photo to assets/foto-casal.jpg to enable preview.'
      : 'Adicione sua foto em assets/foto-casal.jpg para habilitar a visualização.';
    lightboxImage.removeAttribute('src');
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
});

document.querySelectorAll('[data-credential]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const src = link.dataset.credential;
    const image = new Image();
    image.onload = () => openLightbox(src, `${isEnglish ? 'Certificate' : 'Certificado'}: ${link.closest('.course-card').querySelector('h3').textContent}`);
    image.onerror = () => {
      lightboxImage.removeAttribute('src');
      lightboxMessage.textContent = isEnglish
        ? `Add the certificate at: ${src}`
        : `Adicione o certificado em: ${src}`;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    image.src = src;
  });
});

document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });
document.querySelector('#year').textContent = new Date().getFullYear();

const completedCoursesGrid = document.querySelector('#completed-courses-grid');
const coursesMoreButton = document.querySelector('#courses-more');

if (completedCoursesGrid && coursesMoreButton) {
  const completedCourses = [...completedCoursesGrid.querySelectorAll('.course-card')];
  let visibleCompletedCourses = 6;

  function updateCompletedCourses() {
    completedCourses.forEach((course, index) => {
      course.classList.toggle('course-hidden', index >= visibleCompletedCourses);
    });

    const remaining = completedCourses.length - visibleCompletedCourses;
    coursesMoreButton.hidden = remaining <= 0;
    if (remaining > 0) {
      const nextBatch = Math.min(6, remaining);
      coursesMoreButton.textContent = isEnglish
        ? `Show ${nextBatch} more course${nextBatch === 1 ? '' : 's'}`
        : `Ver mais ${nextBatch} curso${nextBatch === 1 ? '' : 's'}`;
    }
  }

  coursesMoreButton.addEventListener('click', () => {
    visibleCompletedCourses = Math.min(visibleCompletedCourses + 6, completedCourses.length);
    updateCompletedCourses();
  });

  updateCompletedCourses();
}
