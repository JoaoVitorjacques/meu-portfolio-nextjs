export default function HomePage() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h3>Óla, meu nome é</h3>
        <h1> João Vitor</h1>
        <h3>Desenvolvedor <span>Full-Stack</span> e <span>amante de ciências exatas</span></h3>

        <p>
          Sou acadêmico em Sistemas para a Internet pela Universidade Católica de Pernambuco, atualmente no terceiro período. Estou dando os primeiros passos na área de desenvolvimento e buscando construir uma base sólida em tecnologias que conectam inovação e criatividade à web.
        </p>

        <div className="social-media">
          <a href="#"><i className='bx bxl-facebook'></i></a>
          <a href="#"><i className='bx bxl-instagram'></i></a>
          <a href="#"><i className='bx bxl-linkedin' ></i></a>
          <a href="#"><i className='bx bxl-twitter'></i></a>
        </div>

        <div>
          <a href="#" className="btn">Download CV</a>
        </div>
      </div>

      <div className="home-img">
        {}
        <img src="/IMG_1406.png" alt="Foto Profissional" width="350" height="500" />
      </div>
    </section>
  );
}