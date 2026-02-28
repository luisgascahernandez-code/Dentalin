import './App.css'

function App() {
  return (
    <>
      {/* HEADER */}
      <header className="header">
        <h1>Clínica Dental Sonrisa Perfecta</h1>
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="inicio" className="hero">
        <h2>Tu sonrisa en las mejores manos</h2>
        <p>Odontología profesional, moderna y sin dolor</p>
        <button>Agendar cita</button>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="servicios">
        <h2>Nuestros servicios</h2>
        <div className="cards">
          <div className="card">
            <h3>Limpieza dental</h3>
            <p>Eliminamos sarro y cuidamos tu sonrisa.</p>
          </div>
          <div className="card">
            <h3>Ortodoncia</h3>
            <p>Brackets y alineadores invisibles.</p>
          </div>
          <div className="card">
            <h3>Blanqueamiento</h3>
            <p>Sonríe con confianza.</p>
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="nosotros">
        <h2>Sobre nosotros</h2>
        <p>
          Somos una clínica comprometida con la salud bucal,
          usando tecnología moderna y trato humano.
        </p>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="contacto">
        <h2>Contacto</h2>
        <p>📍 Dirección: Calle Salud #123</p>
        <p>📞 Teléfono: 55 1234 5678</p>
        <p>🕒 Horario: Lun - Vie 9:00 a 7:00</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Clínica Dental Sonrisa Perfecta</p>
      </footer>
    </>
  )
}

export default App
