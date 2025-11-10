export default function ExperienciaAcademicaPage() {
  return (
    <section className="about-content" style={{ padding: '50px 10%' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
        Experiência <span>Académica</span>
      </h2>

      <div style={{ background: '#323946', padding: '2rem', borderRadius: '8px' }}>
        <h3>Formação Principal</h3>
        <h1>Sistemas para a Internet</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
          <strong>Instituição:</strong> Universidade Católica de Pernambuco (UNICAP)
        </p>
        <p>
          Atualmente no terceiro período, aprofundando conhecimentos em lógica de programação, arquitetura web e desenvolvimento front-end e back-end.
        </p>
      </div>

      <div style={{ background: '#323946', padding: '2rem', borderRadius: '8px', marginTop: '2rem' }}>
        <h3>Formação Anterior</h3>
        <h1>Química (Incompleto)</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
          <strong>Instituição:</strong> Universidade Federal Rural de Pernambuco (UFRPE)
        </p>
        <p>
          Cursei Química, onde desenvolvi uma forte base analítica e em ciências exatas, o que hoje aplico na resolução de problemas lógicos na programação.
        </p>
      </div>

      <div style={{ background: '#323946', padding: '2rem', borderRadius: '8px', marginTop: '2rem' }}>
        <h3>Formação Escolar</h3>
        <h1>Ensino médio (completo)</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
          <strong>Instituição:</strong> EREM Maria Gayão Paulo Guerra
        </p>
        <p>
          Durante o ensino médio, aprimorei minha disciplina, organização e capacidade de trabalhar em equipe. Foi também um período em que desenvolvi o gosto por aprender coisas novas e despertei meu interesse por tecnologia e resolução de problemas.
        </p>
      </div>

    </section>
  );
}