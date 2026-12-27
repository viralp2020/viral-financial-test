/* ========================================
   Navbar scroll effect
   ======================================== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ========================================
   Mobile menu toggle
   ======================================== */
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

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
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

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

// Initialize on load
calculate();

/* ========================================
   Contact form submission
   ======================================== */
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  // Simulate form submission
  setTimeout(() => {
    submitBtn.textContent = 'Message Sent!';
    submitBtn.style.background = '#10b981';

    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.style.background = '';
      submitBtn.disabled = false;
      contactForm.reset();
      calculate();
    }, 2000);
  }, 1000);
});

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
