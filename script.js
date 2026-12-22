// Mật khẩu ở phía trình duyệt chỉ là lớp mở thiệp vui vẻ, không phải bảo mật thực sự.
const PASSCODE = '260703';
const YOUTUBE_ID = '70r_9ENVIyE'; // CONGB ft. buitruonglinh — chờ chút... (CONGB812 ver.)

const gate = document.getElementById('gate');
const scene = document.getElementById('scene');
const form = document.getElementById('pass-form');
const passInput = document.getElementById('passcode');
const passError = document.getElementById('pass-error');
const youtubeFrame = document.getElementById('youtube-frame');
const replayButton = document.getElementById('replay');

const wishes = [
  { id: 'wish-1', text: 'Gửi em cô gái nhận được lá thư này♡!' },
  { id: 'wish-2', text: 'Gửi em một vài lời chúc nho nhỏ.' },
  { id: 'wish-3', text: 'Chúc em có một giáng sinh an lành, ấm áp, ngập tràn những yêu thương và cùng những điều hạnh phúc nhất.' },
  { id: 'wish-4', text: 'Mong em sẽ luôn nở nụ cười cười xinh trên môi, và mong rằng những điều tốt đẹp sẽ đến bên bạn nha.' },
  { id: 'wish-6', text: 'GIÁNG SINH VUI VẺ' }
];

let hasOpened = false;
let typeTimers = [];

function addAtmosphere() {
  const stars = document.getElementById('stars');
  const snow = document.getElementById('snow');
  for (let i = 0; i < 62; i += 1) {
    const star = document.createElement('span');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${2 + Math.random() * 4}s`);
    star.style.setProperty('--delay', `${Math.random() * -5}s`);
    stars.appendChild(star);
  }
  for (let i = 0; i < 46; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = `${0.25 + Math.random() * 0.65}`;
    flake.style.setProperty('--fall', `${8 + Math.random() * 12}s`);
    flake.style.setProperty('--delay', `${Math.random() * -18}s`);
    snow.appendChild(flake);
  }
}

function startMusic() {
  // YouTube Error 153 xuất hiện khi request nhúng thiếu HTTP Referer.
  // Trang cần được mở từ HTTPS (ví dụ GitHub Pages), không mở trực tiếp bằng file://.
  if (youtubeFrame.querySelector('iframe')) return;

  const isWebOrigin = window.location.protocol === 'https:' || window.location.protocol === 'http:';
  if (!isWebOrigin) {
    youtubeFrame.innerHTML = '<p>Hãy mở thiệp bằng địa chỉ website HTTPS trên GitHub Pages để trình phát YouTube nhận diện được trang. Bạn vẫn có thể dùng liên kết nhạc chính thức bên dưới.</p>';
    return;
  }

  const params = new URLSearchParams({
    autoplay: '1',
    playsinline: '1',
    controls: '1',
    rel: '0',
    modestbranding: '1',
    origin: window.location.origin
  });

  const iframe = document.createElement('iframe');
  iframe.title = 'chờ chút... — CONGB ft. buitruonglinh (YouTube chính thức)';
  // Dùng domain nhúng chuẩn và gửi origin của website để YouTube nhận diện nguồn phát.
  iframe.src = `https://www.youtube.com/embed/${YOUTUBE_ID}?${params.toString()}`;
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  iframe.loading = 'eager';
  youtubeFrame.replaceChildren(iframe);
}

function clearTypeTimers() {
  typeTimers.forEach((timer) => window.clearTimeout(timer));
  typeTimers = [];
}

function typeLine(element, text, delay, speed) {
  const timer = window.setTimeout(() => {
    let index = 0;
    element.textContent = '';
    const writeNext = () => {
      if (index < text.length) {
        element.textContent += text.charAt(index);
        index += 1;
        const nextTimer = window.setTimeout(writeNext, speed);
        typeTimers.push(nextTimer);
      }
    };
    writeNext();
  }, delay);
  typeTimers.push(timer);
}

function startLetter() {
  clearTypeTimers();
  wishes.forEach((wish) => {
    const element = document.getElementById(wish.id);
    element.textContent = '';
  });
  let delay = 3200;
  wishes.forEach((wish, index) => {
    const element = document.getElementById(wish.id);
    typeLine(element, wish.text, delay, index === wishes.length - 1 ? 44 : 27);
    delay += wish.text.length * (index === wishes.length - 1 ? 44 : 27) + 440;
  });
}

function openGreeting() {
  hasOpened = true;
  gate.classList.add('is-leaving');
  scene.classList.add('is-active');
  document.body.classList.add('is-open');
  startMusic();
  startLetter();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const entered = passInput.value.trim();
  if (entered !== PASSCODE) {
    passError.textContent = 'Mật khẩu chưa đúng, bạn thử lại nhé.';
    passInput.setAttribute('aria-invalid', 'true');
    passInput.select();
    return;
  }
  passError.textContent = '';
  passInput.removeAttribute('aria-invalid');
  openGreeting();
});

passInput.addEventListener('input', () => {
  passError.textContent = '';
  passInput.removeAttribute('aria-invalid');
});

replayButton.addEventListener('click', () => {
  if (!hasOpened) return;
  startLetter();
});

addAtmosphere();
passInput.focus({ preventScroll: true });
