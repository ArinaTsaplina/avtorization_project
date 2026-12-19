/* пара логин-пароль */
const CORRECT_LOGIN = 'rana@example.com';
const CORRECT_PASSWORD = 'budapest2026';

const STORAGE_KEY = 'hotel-login';

/* элементы для дальнейших действий */
const form = document.querySelector('#auth-form');
const emailInput = document.querySelector('.field');   
const passwordInput = document.querySelector('.password');
const loginButton = document.querySelector('.btn-login');
const googleButton = document.querySelector('.btn-google');
const forgotLink = document.querySelector('.link-forgot');
const rememberBox = document.querySelector('.remember input');

const messageBox = document.createElement('p');
messageBox.className = 'form-message';
form.insertBefore(messageBox, loginButton);

/* валидация полей */
const isEmail = (value) => {
  const at = value.indexOf('@');
  const dot = value.indexOf('.', at + 1);
  return at > 0 && dot > at + 1 && dot < value.length - 1;
};

const isPhone = (value) => {
  const digits = value.replace(/\D/g, '');
  return digits.length === 11;
};

const isPasswordValid = (value) =>
  value.length >= 8 && value.split('').some((ch) => ch >= '0' && ch <= '9');

const normalizeLogin = (value) => {
  const cleaned = value.trim().toLowerCase();
  return isPhone(cleaned) ? cleaned.replace(/\D/g, '') : cleaned;
};

/* вывод */
const showMessage = (text, type) => {
  messageBox.textContent = text;
  messageBox.className = `form-message form-message-${type}`;
};

const clearMessage = () => {
  messageBox.textContent = '';
  messageBox.className = 'form-message';
};

/* хранение данных */
const saveLogin = (login) => {
  const storage = rememberBox.checked ? localStorage : sessionStorage;
  storage.setItem(STORAGE_KEY, login);
};

const restoreLogin = () => {
  const saved = localStorage.getItem(STORAGE_KEY) ||
                sessionStorage.getItem(STORAGE_KEY);
  if (saved === null) return;
  emailInput.value = saved; 
  showMessage(`Мы вас запомнили: ${saved}. Осталось ввести пароль.`, 'info');
};

/* проверка данных */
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

/* обработчики событий */
loginButton.addEventListener('click', handleLogin);

const onEnter = (event) => {
  if (event.key === 'Enter') handleLogin();
};
emailInput.addEventListener('keydown', onEnter);
passwordInput.addEventListener('keydown', onEnter);

emailInput.addEventListener('input', () => {
  const value = emailInput.value.trim();
  const ok = value !== '' && (isEmail(value) || isPhone(value));
  emailInput.classList.toggle('field-ok', ok);
  emailInput.classList.toggle('field-error', value !== '' && !ok);
  if (value !== '') clearMessage();
});

passwordInput.addEventListener('blur', () => {
  const value = passwordInput.value;
  if (value !== '' && !isPasswordValid(value)) {
    showMessage('Пароль слишком простой: минимум 8 символов и цифра.', 'error');
  }
});

rememberBox.addEventListener('change', () => {
  showMessage(
    rememberBox.checked ? 'Запомнили вас!' : 'Не будем запоминать.',
    'info'
  );
});

forgotLink.addEventListener('click', (event) => {
  event.preventDefault();
  showMessage('В демо-версии восстановление пароля не работает.', 'info');
});

googleButton.addEventListener('click', () => {
  showMessage('Вход через Google подключим в следующей версии.', 'info');
});

/* пасхалка портрет*/
const eggBox = document.querySelector('.easter-egg');
const eggImg = document.querySelector('.egg-img');
const eggText = document.querySelector('.egg-text');

eggBox.addEventListener('click', () => {
  eggImg.hidden = !eggImg.hidden;
  eggText.hidden = !eggText.hidden;
});

/* сохранённый логин если он есть */
restoreLogin();