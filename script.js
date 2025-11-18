// Typing animation
const typedEl = document.getElementById('typed');
const phrases = [
  'Full Stack Web Developer (MERN Stack)',
  'HTML • CSS • JavaScript (ES6+)',
  'React.js • Node.js • Express',
  'I build responsive, user-friendly apps'
];

let tIndex = 0, charIndex = 0, forward = true;

function typeLoop() {
  const current = phrases[tIndex];
  if (forward) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      forward = false;
      setTimeout(typeLoop, 1000);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      forward = true;
      tIndex = (tIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, forward ? 60 : 30);
}
typeLoop();

// fill skill bars when in view
const fills = document.querySelectorAll('.fill');
function animateSkillFill() {
  fills.forEach(f => {
    const val = f.dataset.fill || '60%';
    f.style.width = val;
  });
}

// reveal elements on scroll
const observers = [];
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // if contains skill fill, animate bars
      if (entry.target.querySelectorAll('.fill').length || entry.target.classList.contains('skill')) {
        animateSkillFill();
      }
      io.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});

revealEls.forEach(el => io.observe(el));

// handle contact form (no backend) - just show a toast
function handleForm(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const msg = form.msg.value.trim();
  if(!name || !email || !msg) return alert('Please complete the form.');
  // show success (simple)
  showToast('Message sent — I will get back to you soon!');
  form.reset();
  return false;
}
window.handleForm = handleForm;

// simple toast
function showToast(txt){
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = txt;
  Object.assign(t.style, {
    position: 'fixed',
    right: '18px',
    bottom: '18px',
    background: 'linear-gradient(90deg,#7b61ff,#00d4ff)',
    color: '#04111a',
    padding: '12px 16px',
    borderRadius: '10px',
    boxShadow: '0 8px 30px rgba(2,6,23,0.6)',
    zIndex: 9999,
    fontWeight: 700
  });
  document.body.appendChild(t);
  setTimeout(()=> t.style.opacity = '0', 2600);
  setTimeout(()=> t.remove(), 3000);
}

// set year
document.getElementById('year').textContent = new Date().getFullYear();
