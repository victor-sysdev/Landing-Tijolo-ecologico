import BrickAnimation from "./components/BrickAnimation.jsx";
import logo from "./assets/logo.png";

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <img className="header__logo" src={logo} alt="Logo da marca" width="257" height="321" />
      </header>

      <main className="hero">
        <div className="hero__inner">
          <div className="hero__copy">
            <h1 className="hero__title">Estamos construindo algo novo.</h1>
            <p className="hero__subtitle">
              Uma nova forma de transformar resíduos em possibilidades, unindo
              inovação, sustentabilidade e construção.
            </p>
            <p className="hero__soon" aria-label="Em breve">EM BREVE</p>
            <p className="hero__caption">Uma nova história está sendo construída.</p>
          </div>

          <div className="hero__art">
            <BrickAnimation />
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Construindo um futuro mais sustentável.</p>
      </footer>
    </div>
  );
}
