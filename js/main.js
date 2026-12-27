/* ========================================
   Custom cursor
   ======================================== */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

if (cursor && cursorFollower) {
  let mouseX = 0;
  let mouseY = 0;
  let followerX = 0;
  let followerY = 0;

  document.body.classList.add('cursor-active');

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    const distX = mouseX - followerX;
    const distY = mouseY - followerY;

    followerX += distX * 0.15;
    followerY += distY * 0.15;

    cursor.style.transform = `translate(${mouseX - 7}px, ${mouseY - 7}px)`;
    cursorFollower.style.transform = `translate(${followerX - 35}px, ${followerY - 35}px)`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  const interactiveEls = document.querySelectorAll('a, button, input, .service-card, .card-link, .nav-link');
  interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '18px';
      cursor.style.height = '18px';
      cursor.style.backgroundColor = 'var(--color-accent)';
      cursorFollower.style.width = '80px';
      cursorFollower.style.height = '80px';
      cursorFollower.style.backgroundColor = 'rgba(14, 165, 233, 0.2)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '10px';
      cursor.style.height = '10px';
      cursor.style.backgroundColor = 'var(--color-accent)';
      cursorFollower.style.width = '40px';
      cursorFollower.style.height = '40px';
      cursorFollower.style.backgroundColor = 'transparent';
    });
  });
}

/* ========================================
   Navbar scroll effect
   ======================================== */
const navbar = document.getElementById('navbar');

if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* ========================================
   Mobile menu toggle
   ======================================== */
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/* ========================================
   Reveal on scroll
   ======================================== */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ========================================
   Image tilt effect on service cards
   ======================================== */
document.querySelectorAll('.service-card').forEach(card => {
  const img = card.querySelector('img');
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    img.style.transform = `scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    img.style.transform = 'scale(1) rotateX(0) rotateY(0)';
  });
});

/* ========================================
   Calculator interactivity
   ======================================== */
const incomeInput = document.getElementById('income');
const taxRateInput = document.getElementById('taxRate');
const contributionInput = document.getElementById('contribution');

const incomeVal = document.getElementById('income-val');
const taxVal = document.getElementById('tax-val');
const contribVal = document.getElementById('contrib-val');
const resultEl = document.getElementById('result');

if (incomeInput && taxRateInput && contributionInput) {
  function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  function calculate() {
    const income = parseFloat(incomeInput.value);
    const taxRate = parseFloat(taxRateInput.value);
    const contributionPct = parseFloat(contributionInput.value);

    const contributionAmount = income * (contributionPct / 100);
    const taxSavings = contributionAmount * (taxRate / 100);

    incomeVal.textContent = formatCurrency(income);
    taxVal.textContent = taxRate + '%';
    contribVal.textContent = contributionPct + '%';
    resultEl.textContent = formatCurrency(taxSavings);
  }

  [incomeInput, taxRateInput, contributionInput].forEach(input => {
    input.addEventListener('input', calculate);
  });

  calculate();
}

/* ========================================
   Contact form submission
   ======================================== */
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

if (contactForm && submitBtn) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = 'Message Sent!';
      submitBtn.style.background = '#10b981';

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
        contactForm.reset();
        if (typeof calculate === 'function') calculate();
      }, 2000);
    }, 1000);
  });
}

/* ========================================
   Service card click feedback
   ======================================== */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('click', () => {
    card.style.transform = 'scale(0.98)';
    setTimeout(() => {
      card.style.transform = '';
    }, 150);
  });
});
