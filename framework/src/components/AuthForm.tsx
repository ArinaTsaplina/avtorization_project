import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { Button } from './Button';
import { InputField } from './InputField';
import { Message } from './Message';
import {
  CORRECT_LOGIN,
  CORRECT_PASSWORD,
  STORAGE_KEY,
  isEmail,
  isPhone,
  isPasswordValid,
  normalizeLogin,
} from '../utils';

export function AuthForm() {
  const {
    email,
    password,
    remember,
    message,
    messageType,
    setEmail,
    setPassword,
    toggleRemember,
    showMessage,
    clearMessage,
  } = useAuthStore();


  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      setEmail(saved);
      showMessage(`Мы вас запомнили: ${saved}. Осталось ввести пароль.`, 'info');
    }
  }, [setEmail, showMessage]);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (value !== '') clearMessage();
  };

  const handlePasswordBlur = () => {
    if (password !== '' && !isPasswordValid(password)) {
      showMessage('Пароль слишком простой: минимум 8 символов и цифра.', 'error');
    }
  };

  const handleRemember = () => {
    toggleRemember();
    showMessage(!remember ? 'Запомнили вас!' : 'Не будем запоминать.', 'info');
  };

  const handleForgot = () => {
    showMessage('В демо-версии восстановление пароля не работает.', 'info');
  };

  const handleGoogle = () => {
    showMessage('Вход через Google подключим в следующей версии.', 'info');
  };

  const handleLogin = () => {
    const login = email.trim();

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

    const ok =
      normalizeLogin(login) === normalizeLogin(CORRECT_LOGIN) && password === CORRECT_PASSWORD;

    if (!ok) {
      showMessage('Неверный логин или пароль.', 'error');
      return;
    }

    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEY, login);
    showMessage(`Добро пожаловать! Мсье Густаво рад приветствовать вас, ${login}!`, 'success');
  };

  const emailOk = email !== '' && (isEmail(email) || isPhone(email));
  const emailClass =
    'field' + (emailOk ? ' field-ok' : email !== '' ? ' field-error' : '');

  return (
    <section id="auth-form" className="center-box">
      <h2 className="form-title">Форма авторизации</h2>

      <div>
        <InputField
          id="email"
          type="text"
          className={emailClass}
          placeholder="Введите почту или телефон"
          value={email}
          onChange={handleEmailChange}
        />
      </div>

      <div>
        <InputField
          id="password"
          type="password"
          className="field password"
          placeholder="Введите пароль"
          value={password}
          onChange={setPassword}
          onBlur={handlePasswordBlur}
        />
      </div>

      <div>
        <a href="#" className="link-forgot" onClick={(e) => { e.preventDefault(); handleForgot(); }}>
          Забыли пароль?
        </a>
      </div>

      <div>
        <label className="remember">
          <input type="checkbox" checked={remember} onChange={handleRemember} />
          Запомнить меня
        </label>
      </div>

      <Message text={message} type={messageType} />

      <Button text="Войти" className="btn-login" type="button" onClick={handleLogin} />

      <div className="divider">
        <span>или</span>
      </div>

      <Button text="Войти с помощью Google" className="btn-google" type="button" onClick={handleGoogle} />

    </section>
  );
}