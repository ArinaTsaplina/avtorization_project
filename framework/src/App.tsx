import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AuthForm } from './components/AuthForm';
import { EasterEgg } from './components/EasterEgg';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <AuthForm />
        <EasterEgg />
      </main>
      <Footer />
    </>
  );
}

export default App;