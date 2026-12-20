/* пара логин-пароль */
const CORRECT_LOGIN = 'rana@example.com';
const CORRECT_PASSWORD = 'budapest2026';

const STORAGE_KEY = 'hotel-login';

/* элементы для дальнейших действий */
const form = /** @type {HTMLElement} */ (document.querySelector('#auth-form'));
const emailInput = /** @type {HTMLInputElement} */ (document.querySelector('.field'));
const passwordInput = /** @type {HTMLInputElement} */ (document.querySelector('.password'));
const loginButton = /** @type {HTMLButtonElement} */ (document.querySelector('.btn-login'));
const googleButton = /** @type {HTMLButtonElement} */ (document.querySelector('.btn-google'));
const forgotLink = /** @type {HTMLAnchorElement} */ (document.querySelector('.link-forgot'));
const rememberBox = /** @type {HTMLInputElement} */ (document.querySelector('.remember input'));

const messageBox = document.createElement('p');
messageBox.className = 'form-message';

/* валидация полей */
/**
 * @param {string} value
 * @returns {boolean}
 */
export const isEmail = (value) => {
  const at = value.indexOf('@');
  const dot = value.indexOf('.', at + 1);
  return at > 0 && dot > at + 1 && dot < value.length - 1;
};

/**
 * @param {string} value
 * @returns {boolean}
 */
export const isPhone = (value) => {
  const digits = value.replace(/\D/g, '');
  return digits.length === 11;
};

/**
 * @param {string} value
 * @returns {boolean}
 */
export const isPasswordValid = (value) =>
  value.length >= 8 && value.split('').some((ch) => ch >= '0' && ch <= '9');

/**
 * @param {string} value
 * @returns {string}
 */
export const normalizeLogin = (value) => {
  const cleaned = value.trim().toLowerCase();
  return isPhone(cleaned) ? cleaned.replace(/\D/g, '') : cleaned;
};

/* вывод */
/**
 * @param {string} text
 * @param {'error' | 'success' | 'info'} type
 * @returns {void}
 */
const showMessage = (text, type) => {
  messageBox.textContent = text;
  messageBox.className = `form-message form-message-${type}`;
};

/** @returns {void} */
const clearMessage = () => {
  messageBox.textContent = '';
  messageBox.className = 'form-message';
};

/* хранение данных */
/**
 * @param {string} login
 * @returns {void}
 */
const saveLogin = (login) => {
  const storage = rememberBox.checked ? localStorage : sessionStorage;
  storage.setItem(STORAGE_KEY, login);
};

/** @returns {void} */
const restoreLogin = () => {
  const saved = localStorage.getItem(STORAGE_KEY) ||
                sessionStorage.getItem(STORAGE_KEY);
  if (saved === null) return;
  emailInput.value = saved;
  showMessage(`Мы вас запомнили: ${saved}. Осталось ввести пароль.`, 'info');
};

/* проверка данных */
/** @returns {void} */
function handleLogin() {
  const login = emailInput.value.trim();
  const password = passwordInput.value;

  if (login === '') {
    showMessage('Введите почту или телефон.', 'error');
    return;
  }
  if (!isEmail(login) && !isPhone(login)) {
    showMessage('Нужен email (например, a@b.ru) или телефон из 11 цифр.', 'error');
    return;
  }
  if (password === '') {
    showMessage('Введите пароль.', 'error');
    return;
  }
  if (!isPasswordValid(password)) {
    showMessage('Пароль: минимум 8 символов и хотя бы одна цифра.', 'error');
    return;
  }

  const ok = normalizeLogin(login) === normalizeLogin(CORRECT_LOGIN) &&
             password === CORRECT_PASSWORD;

  if (!ok) {
    showMessage('Неверный логин или пароль.', 'error');
    return;
  }

  saveLogin(login);
  showMessage(`Добро пожаловать! Мсье Густаво рад приветствовать вас, ${login}!`, 'success');
}

/* обработчики */
/**
 * @param {KeyboardEvent} event
 * @returns {void}
 */
function onEnter(event) {
  if (event.key === 'Enter') handleLogin();
}

/** @returns {void} */
function handleEmailInput() {
  const value = emailInput.value.trim();
  const ok = value !== '' && (isEmail(value) || isPhone(value));
  emailInput.classList.toggle('field-ok', ok);
  emailInput.classList.toggle('field-error', value !== '' && !ok);
  if (value !== '') clearMessage();
}

/** @returns {void} */
function handlePasswordBlur() {
  const value = passwordInput.value;
  if (value !== '' && !isPasswordValid(value)) {
    showMessage('Пароль слишком простой: минимум 8 символов и цифра.', 'error');
  }
}

/** @returns {void} */
function handleRememberChange() {
  showMessage(rememberBox.checked ? 'Запомнили вас!' : 'Не будем запоминать.', 'info');
}

/**
 * @param {MouseEvent} event
 * @returns {void}
 */
function handleForgotClick(event) {
  event.preventDefault();
  showMessage('В демо-версии восстановление пароля не работает.', 'info');
}

/** @returns {void} */
function handleGoogleClick() {
  showMessage('Вход через Google подключим в следующей версии.', 'info');
}

/**
 * @param {HTMLElement} img
 * @param {HTMLElement} text
 * @returns {void}
 */
function toggleEasterEgg(img, text) {
  img.hidden = !img.hidden;
  text.hidden = !text.hidden;
}

if (form && emailInput && passwordInput && loginButton && googleButton && forgotLink && rememberBox) {
  form.insertBefore(messageBox, loginButton);

  loginButton.addEventListener('click', handleLogin);
  emailInput.addEventListener('keydown', onEnter);
  passwordInput.addEventListener('keydown', onEnter);
  emailInput.addEventListener('input', handleEmailInput);
  passwordInput.addEventListener('blur', handlePasswordBlur);
  rememberBox.addEventListener('change', handleRememberChange);
  forgotLink.addEventListener('click', handleForgotClick);
  googleButton.addEventListener('click', handleGoogleClick);

  const eggBox = /** @type {HTMLElement} */ (document.querySelector('.easter-egg'));
  const eggImg = /** @type {HTMLElement} */ (document.querySelector('.egg-img'));
  const eggText = /** @type {HTMLElement} */ (document.querySelector('.egg-text'));
  if (eggBox && eggImg && eggText) {
    eggBox.addEventListener('click', () => toggleEasterEgg(eggImg, eggText));
  }

  restoreLogin();
}