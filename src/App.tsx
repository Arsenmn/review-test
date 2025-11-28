import { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    document.body.classList.add("loaded");
    return () => {
      document.body.classList.remove("loaded");
    };
  }, []);

  return (
    <>
      <header className="header">
        <div className="logo">
          <img src="/teamriseLogo.png" alt="Logo" className="logo-image" />
        </div>
        <button className="login-btn">Войти</button>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1>
            Заголовок
            <br />
            какой-то
          </h1>
          <p>Подзаголовок, поясняющий суть продукта.</p>
          <button className="cta">Начать</button>
        </div>

        <div className="hero-image"></div>
      </section>
    </>
  );
}

export default App;
