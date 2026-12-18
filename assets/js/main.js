/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
navToggle = document.getElementById('nav-toggle'),
navClose = document.getElementById('nav-close');

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link');

function linkAction () {
  const navMenu = document.getElementById('nav-menu');
  // when we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove('show-menu');
}

navLink.forEach((n) => n.addEventListener('click', linkAction));
/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
  const header = document.getElementById('header');
  //When the scroll is greater than 80 viewpoint height, add the scroll-header class to header tag
  if (this.scrollY >= 80) header.classList.add('scroll-header');
  else header.classList.remove('scroll-header');
}

window.addEventListener('scroll', scrollHeader);

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
  const scrollUp = document.getElementById('scroll-up');
  //When the scroll is greater than 350 viewpoint height, add the show-scroll class to scroll-top class
  if (this.scrollY >= 350) scrollUp.classList.add('show-scroll');
  else scrollUp.classList.remove('show-scroll');
}

window.addEventListener('scroll', scrollUp);
/*==================== ABOUT TABS ====================*/
const tabs = document.querySelectorAll('[data-target]'),
      tabContents = document.querySelectorAll('[data-content]');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = document.querySelector(tab.dataset.target);

            tabContents.forEach(tabContent => {
                tabContent.classList.remove('tab__active');
            });

            target.classList.add('tab__active');

            tabs.forEach((tab) => {
              tab.classList.remove('tab__active');
            });

            tab.classList.add('tab__active')
        });
      });
/*=============== CONTACT FORM =============== */
 const contactForm = document.getElementById('contact-form'),
  contactName = document.getElementById('contact-name'),
  contactEmail = document.getElementById('contact-email'),
  contactSubject = document.getElementById('contact-subject'),
  contactMessage = document.getElementById('contact-message'),
  errorMessage = document.getElementById('error-message');

const sendEmail = (e) => {
  e.preventDefault();

  if (
    contactName.value.trim() === '' ||
    contactEmail.value.trim() === '' ||
    contactSubject.value.trim() === '' ||
    contactMessage.value.trim() === ''
  ) {
    errorMessage.classList.remove('color-first');
    errorMessage.textContent = 'Write all the input fields';
    return;
  }

  /*if (!window.emailjs) {
    errorMessage.classList.remove('color-first');
    errorMessage.textContent = 'Email service could not load. Please try again.';
    return;
  }*/

  const submitButton = contactForm.querySelector('[type="submit"]');
  submitButton.disabled = true;
  submitButton.value = 'Sending...';
  errorMessage.textContent = '';

  emailjs.sendForm(
    'service_5bb91ns',
    'template_w79jbdi',
    '#contact-form',
    'r2K5L2M1j-Sz1Xa-V'
  ).then(() => {
    errorMessage.classList.add('color-first');
    errorMessage.textContent = 'Message sent successfully 📨';

    contactName.value = '';
    contactEmail.value = '';
    contactSubject.value = '';
    contactMessage.value = '';

    setTimeout(() => {
      errorMessage.textContent = '';
      errorMessage.classList.remove('color-first');
    }, 5000);
  }).catch((error) => {
    console.error('EmailJS send failed:', error);
    errorMessage.classList.remove('color-first');
    errorMessage.textContent = 'Message could not be sent. Please try again.';
  }).finally(() => {
    submitButton.disabled = false;
    submitButton.value = 'submit';
  });
};

contactForm.addEventListener('submit', sendEmail);