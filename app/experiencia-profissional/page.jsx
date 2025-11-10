// Arquivo: app/experiencia-profissional/page.jsx

export default function ExperienciaProfissionalPage() {
  return (
    // Sua secção "Services" convertida
    <section className="services" id="services">
      <h2>Nossos <span>Serviços</span></h2>

      <div className="services-container">
        <div className="services-box">
          <i className='bx bx-code-alt'></i>
          <h3>Desenvolvedor Web</h3>

          <p>
            Ofereço soluções criativas e funcionais para o desenvolvimento web
          </p>
          <a href="#" className="btn">Leia mais</a>
        </div>

        <div className="services-box">
          <i className='bx bx-code-curly'></i>
          <h3>Desenvolvedor back-end</h3>

          <p>
            Desenvolvo back-end com foco em lógica, banco de dados e APIs.
          </p>
          <a href="#" className="btn">Leia mais</a>
        </div>

        <div className="services-box">
          <i className='bx bx-mobile-alt'></i>
          <h3>Desenvolvedor Mobile</h3>

          <p>
            Desenvolvo apps mobile focados em desempenho e usabilidade.
          </p>
          <a href="#" className="btn">Leia mais</a>
        </div>
      </div>
    </section>
  );
}