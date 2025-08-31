// Ano
const ano = document.getElementById('ano');
ano.textContent = new Date().getFullYear();


// Tema
const toggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');
if (saved) document.documentElement.setAttribute('data-theme', saved);
toggle.addEventListener('click', () => {
const atual = document.documentElement.getAttribute('data-theme');
const proximo = atual === 'dark' ? 'light' : 'dark';
document.documentElement.setAttribute('data-theme', proximo);
localStorage.setItem('theme', proximo);
});


// Formulário
const enviar = document.getElementById('enviarBtn');
enviar.addEventListener('click', () => {
alert('Obrigado! Esta é apenas uma simulação.');
});


// Copiar e-mail
const copiar = document.getElementById('copiarEmail');
copiar.addEventListener('click', async () => {
await navigator.clipboard.writeText('voce@email.com');
alert('E-mail copiado!');
});


// Reveal
const observer = new IntersectionObserver(entries => {
entries.forEach(e => {
if (e.isIntersecting) {
e.target.classList.add('in');
observer.unobserve(e.target);
}
});
},{threshold:0.2});

// Painel de contato
const contactBtn = document.getElementById('contactBtn');
const contactPanel = document.getElementById('contactPanel');
const closePanel = document.getElementById('closePanel');

contactBtn.addEventListener('click', () => {
  contactPanel.classList.add('open');
});

closePanel.addEventListener('click', () => {
  contactPanel.classList.remove('open');
});

document.querySelector('.contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Mensagem simulada! Configure um serviço de e-mail (ex: Formspree) para envio real.');
  contactPanel.classList.remove('open');
});


document.querySelectorAll('.reveal').forEach(el => observer.observe(el));