// ─── DROPDOWN MENU FUNCTIONALITY ──────────────────
document.addEventListener('DOMContentLoaded', function() {
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  
  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      e.preventDefault();
      const parentLi = this.closest('li');
      
      // Close other dropdowns
      document.querySelectorAll('nav li.has-dropdown').forEach(li => {
        if (li !== parentLi) {
          li.classList.remove('active');
        }
      });
      
      // Toggle current dropdown
      parentLi.classList.toggle('active');
    });
  });
  
  // Close dropdown when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('nav')) {
      document.querySelectorAll('nav li.has-dropdown').forEach(li => {
        li.classList.remove('active');
      });
    }
  });
  
  // Close dropdown when clicking a link
  const dropdownLinks = document.querySelectorAll('.dropdown-menu a');
  dropdownLinks.forEach(link => {
    link.addEventListener('click', function() {
      document.querySelectorAll('nav li.has-dropdown').forEach(li => {
        li.classList.remove('active');
      });
    });
  });
});

// ─── HEADER SHADOW ON SCROLL ──────────────────────
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (window.scrollY > 0) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ─── SMOOTH SCROLL FOR ANCHOR LINKS ────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ─── FORM SUBMISSION ──────────────────────────────
function handleSubmit(event) {
  event.preventDefault();
  alert('Thank you for your message! We will get back to you soon.');
  event.target.reset();
  return false;
}
