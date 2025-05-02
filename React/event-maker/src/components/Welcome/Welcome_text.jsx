import './Welcome_text.css';

export default function WelcomeText() {
  return (
    <div id="welcome">
      <div className="container">
        <div className="row">
          <div className="welcome-col">
            <h2>Bienvenido a Event Maker</h2>
            <h1 className="subtitle">Encuentre aquí sus soluciones para eventos</h1>
            <p>
              En Event Maker le ayudamos a encontrar el lugar perfecto para cada ocasión. Ya sea una fiesta, una reunión corporativa o un taller, 
              contamos con salas cómodas, accesibles y totalmente equipadas para que su evento sea un éxito desde el primer momento.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
