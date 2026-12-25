// Регистрация и вход через Firebase Authentication
import { firebaseConfig } from './firebase-config.js';
import './cards.js';
const sdk = 'https://www.gstatic.com/firebasejs/13.2.0/';

const btn = document.createElement('button');
btn.type = 'button'; btn.className = 'auth'; btn.textContent = 'Войти / Регистрация';
document.querySelector('nav').append(btn);

// Телефон: шапка скрыта при открытии и появляется при прокрутке вверх
const nav = document.querySelector('nav'), phone = matchMedia('(max-width: 600px)');
let lastY = scrollY;
addEventListener('scroll', () => {
    if (Math.abs(scrollY - lastY) < 8) return;
    nav.classList.toggle('nav-hidden', phone.matches && scrollY > lastY);
    lastY = scrollY;
}, { passive: true });
const hideHeader = () => {
    if (phone.matches && scrollY === 0) scrollTo({ top: document.querySelector('main').offsetTop, behavior: 'instant' });
    if (phone.matches) nav.classList.add('nav-hidden');
};
document.readyState === 'complete' ? hideHeader() : addEventListener('load', hideHeader);

document.body.insertAdjacentHTML('beforeend', `
<dialog id="auth-box">
  <form>
    <label>Email <input type="email" name="email" autocomplete="email" required></label>
    <label>Пароль <input type="password" name="password" minlength="6" autocomplete="current-password" required></label>
    <button class="back-link" value="login">Войти</button>
    <button class="back-link" value="signup">Зарегистрироваться</button>
    <p><button type="button" class="auth" id="forgot">Забыли пароль?</button>
       <button type="button" class="auth" id="close">Закрыть</button></p>
    <p id="auth-msg" role="status"></p>
  </form>
</dialog>`);
const box = document.getElementById('auth-box'), form = box.querySelector('form'), msg = document.getElementById('auth-msg');
const say = text => msg.textContent = text;
const open = () => box.showModal();
document.getElementById('close').onclick = () => box.close();
document.querySelectorAll('[data-login]').forEach(e => e.onclick = open);
btn.onclick = open;
form.onsubmit = e => { e.preventDefault(); say('Регистрация пока не подключена.'); };

const errors = {
    'auth/email-already-in-use': 'Этот email уже зарегистрирован. Нажмите «Войти».',
    'auth/invalid-credential': 'Неверный email или пароль.',
    'auth/invalid-email': 'Проверьте, правильно ли написан email.',
    'auth/weak-password': 'Пароль слишком простой: нужно минимум 6 символов.',
    'auth/too-many-requests': 'Слишком много попыток. Попробуйте позже.',
    'auth/unauthorized-domain': 'Этот адрес сайта не добавлен в Firebase.'
};
const fail = err => say(errors[err.code] || 'Ошибка: ' + (err.code || err.message));

if (firebaseConfig.apiKey !== 'ВСТАВЬТЕ') {
    try {
        const { initializeApp } = await import(sdk + 'firebase-app.js');
        const fb = await import(sdk + 'firebase-auth.js');
        const auth = fb.getAuth(initializeApp(firebaseConfig));

        form.onsubmit = async e => {
            e.preventDefault();
            const action = e.submitter?.value === 'signup' ? fb.createUserWithEmailAndPassword : fb.signInWithEmailAndPassword;
            say('Подождите…');
            try {
                await action(auth, form.email.value, form.password.value);
                form.reset(); say(''); box.close();
            } catch (err) { fail(err); }
        };
        document.getElementById('forgot').onclick = async () => {
            if (!form.email.reportValidity() || !form.email.value) return say('Сначала введите email.');
            try {
                await fb.sendPasswordResetEmail(auth, form.email.value);
                say('Если такой аккаунт есть, письмо для смены пароля отправлено.');
            } catch (err) { fail(err); }
        };
        fb.onAuthStateChanged(auth, user => {
            btn.textContent = user ? 'Выйти' : 'Войти / Регистрация';
            btn.onclick = user ? () => fb.signOut(auth) : open;
            document.querySelectorAll('.for-user').forEach(el => el.hidden = !user);
            document.querySelectorAll('.for-guest').forEach(el => el.hidden = !!user);
        });
    } catch (err) {
        form.onsubmit = e => { e.preventDefault(); say('Сервис регистрации не загрузился. Обновите страницу.'); };
    }
}
