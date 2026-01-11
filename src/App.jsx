import AuthInputs from './components/AuthInputs.jsx';
import Header from './components/Header.jsx';

/* Main application component rendering Header and AuthInputs */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <AuthInputs />
      </main>
    </>
  );
}
