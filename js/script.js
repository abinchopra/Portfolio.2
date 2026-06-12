// js/script.js
// Initialize AOS (Animate on Scroll)
AOS.init({
  duration: 800,
  once: true
});

// Initialize Typed.js for hero typing effect
new Typed('#typed-hero', {
  strings: [
    'Web Developer',
    'Graphics Designer',
    'Cyber Security Enthusiast'
  ],
  typeSpeed: 50,
  backSpeed: 30,
  backDelay: 2000,
  loop: true
});

// Initialize particles.js with a matrix style configuration
particlesJS('particle-bg', {
  "particles": {
    "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
    "color": { "value": ["#00d9ff", "#00ff88", "#8b5cf6"] },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5, "random": true },
    "size": { "value": 3, "random": true },
    "move": { "direction": "bottom", "speed": 2, "out_mode": "out" }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": { "onhover": { "enable": true, "mode": "repulse" } }
  },
  "retina_detect": true
});

// Counter animation for statistics
$(document).ready(function() {
  $('.about-section .col-md-4 h3[data-count]').each(function() {
    var $this = $(this),
        countTo = $this.attr('data-count');
    $({ countNum: $this.text() }).animate({ countNum: countTo }, {
      duration: 2000,
      easing: 'swing',
      step: function() {
        $this.text(Math.floor(this.countNum));
      },
      complete: function() {
        $this.text(this.countNum);
      }
    });
  });
});

// Portfolio filter
$(document).on('click', '.filter-btn', function() {
  var filter = $(this).data('filter');
  $('.filter-btn').removeClass('active');
  $(this).addClass('active');
  if (filter === 'all') {
    $('.portfolio-item').show();
  } else {
    $('.portfolio-item').hide();
    $('.portfolio-item[data-category="' + filter + '"]').show();
  }
});

// Contact form validation
$('#contact-form').on('submit', function(e) {
  e.preventDefault();
  var valid = true;
  $(this).find('input, textarea').each(function() {
    if (!this.checkValidity()) {
      valid = false;
      $(this).addClass('is-invalid');
    } else {
      $(this).removeClass('is-invalid');
    }
  });
  if (valid) {
    // Simulate success message
    alert('Message sent successfully!');
    this.reset();
  }
});

// Back to top button
var backToTop = $('#back-to-top');
$(window).on('scroll', function() {
  if ($(this).scrollTop() > 300) {
    backToTop.fadeIn();
  } else {
    backToTop.fadeOut();
  }
});
backToTop.on('click', function(e) {
  e.preventDefault();
  $('html, body').animate({ scrollTop: 0 }, 800);
});
