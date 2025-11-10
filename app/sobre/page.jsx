export default function SobrePage() {
  return (
    <div>
      {}
      <section className="about" id="about">
        <div className="about-img">
          <img src="/IMG_1406.png" alt="Sobre Mim" width="250" height="500" />
        </div>

        <div className="about-content">
          <h3>Sobre Mim</h3>
          <h1>Desenvolvedor <span>Full-Stack</span> e <span> amante de ciências exatas</span></h1>

          <p>
            Olá, eu sou João Vitor, tenho 20 anos e sou um desenvolvedor iniciante em busca de transformar minha paixão por tecnologia em projetos impactantes e criativos.
            Por um tempo, me aventurei no universo da Química, cursando na Universidade Federal Rural de Pernambuco (UFRPE). Embora tenha sido uma experiência enriquecedora, percebi que meu verdadeiro interesse estava na tecnologia e na lógica das ciências exatas. Essa mudança foi um marco na minha trajetória, me motivando a buscar novos caminhos como desenvolvedor.
          </p>

          {/* Pode manter este botão ou removê-lo, já que está na página "Sobre" */}
          <a href="#" className="btn">Leia mais sobre mim</a>
        </div>
      </section>

      {}
      <section className="contact" id="contact">
        <h2>Entre em <span> contato comigo!</span></h2>

        <form action="">
          <div className="input-box">
            <input type="text" placeholder="Nome completo" />
            <input type="email" placeholder="E-mail" />
          </div>

          <div className="input-box">
            <input type="number" placeholder="Número de telefone" />
            <input type="text" placeholder="Assunto" />
          </div>

          <textarea cols="30" rows="8" placeholder="Mensagem"></textarea>

          <a href="#" className="btn">Enviar a mensagem</a>
        </form>
      </section>

      {}
      <section className="tecnologias" style={{ padding: '50px 10%', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Tecnologias Usadas neste Projeto</h2>
        <ul style={{ listStyle: 'none', padding: 0, fontSize: '1.2rem' }}>
          <li style={{ marginBottom: '1rem' }}>React</li>
          <li style={{ marginBottom: '1rem' }}>Next.js (App Router)</li>
          <li style={{ marginBottom: '1rem' }}>Tailwind CSS (na instalação)</li>
          <li style={{ marginBottom: '1rem' }}>CSS Global (o seu style.css)</li>
          <li style={{ marginBottom: '1rem' }}>API do GitHub (na página de Projetos)</li>
          <li style={{ marginBottom: '1rem' }}>Vercel (para hospedagem)</li>
        </ul>
      </section>

    </div>
  );
}