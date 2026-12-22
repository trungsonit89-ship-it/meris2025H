// Mật khẩu ở phía trình duyệt chỉ là lớp mở thiệp vui vẻ, không phải bảo mật thực sự.
const PASSCODE = '260703';

const gate = document.getElementById('gate');
const scene = document.getElementById('scene');
const form = document.getElementById('pass-form');
const passInput = document.getElementById('passcode');
const passError = document.getElementById('pass-error');
const replayButton = document.getElementById('replay');
const music = document.getElementById('background-music');
const musicStatus = document.getElementById('music-status');

const wishes = [
  { id: 'wish-1', text: 'Gửi em, cô gái nhận được lá thư này♡!' },
  { id: 'wish-2', text: 'Gửi em một vài lời chúc nho nhỏ.' },
  { id: 'wish-3', text: 'Chúc em có một giáng sinh an lành, ấm áp, ngập tràn những yêu thương và cùng những điều hạnh phúc nhất.' },
  { id: 'wish-4', text: 'Mong em sẽ luôn nở nụ cười cười xinh trên môi, và mong rằng những điều tốt đẹp sẽ đến bên em nha.♡' },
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
  if (!music) return;

  // Gọi play() trực tiếp từ thao tác nhấn nút Mở lời chúc để trình duyệt
  // nhận diện đây là yêu cầu phát nhạc do người xem chủ động thực hiện.
  music.volume = 0.5;

  const playRequest = music.play();
  if (playRequest && typeof playRequest.then === 'function') {
    playRequest
      .then(() => {
        if (musicStatus) musicStatus.textContent = 'Đang phát nhạc nền ♫';
      })
      .catch((error) => {
        console.warn('Trình duyệt chưa cho phép phát nhạc:', error);
        if (musicStatus) {
          musicStatus.textContent = 'Chưa phát được nhạc. Hãy kiểm tra file MP3 và cài đặt âm thanh của trình duyệt.';
        }
      });
  }
}

music.addEventListener('error', () => {
  if (musicStatus) {
    musicStatus.textContent = 'Không tìm thấy MP3. Hãy kiểm tra music/christmas.mp3.';
  }
});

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
    if (element) element.textContent = '';
  });

  let delay = 3200;
  wishes.forEach((wish, index) => {
    const element = document.getElementById(wish.id);
    if (!element) return;

    const speed = index === wishes.length - 1 ? 44 : 27;
    typeLine(element, wish.text, delay, speed);
    delay += wish.text.length * speed + 440;
  });
}

function openGreeting() {
  if (hasOpened) return;

  hasOpened = true;
  gate.classList.add('is-leaving');
  scene.classList.add('is-active');
  document.body.classList.add('is-open');

  // Nhạc bắt đầu cùng thao tác mở thiệp, không cần nút phát nhạc riêng.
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
