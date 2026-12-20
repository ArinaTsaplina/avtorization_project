import { useState } from 'react';
import reactLogo from './assets/react.svg';
import './App.css';
import { useAuthStore } from './store/authStore';

function App() {
  const [count, setCount] = useState(0);
  const { email, message, setEmail, showMessage } = useAuthStore();

  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React + Zustand</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <div className="card">
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
        />
        <button onClick={() => showMessage(`Введено: ${email}`, 'info')}>
          Сохранить в store
        </button>
        <p>email в store: {email || '—'}</p>
        <p>message в store: {message || '—'}</p>
      </div>
    </>
  );
}

export default App;