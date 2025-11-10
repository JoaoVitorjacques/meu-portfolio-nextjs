async function getRepos() {
  const username = "JoaoVitorjacques";
  
  const url = `https://api.github.com/users/${username}/repos?sort=updated`;

  try {
    const res = await fetch(url, {
      cache: 'no-store' 
    });

    if (!res.ok) {
      throw new Error(`Falha ao buscar dados: ${res.status}`);
    }
    return await res.json();

  } catch (error) {
    console.error("Erro ao buscar repositórios do GitHub:", error);
    return []; 
  }
}

export default async function ProjetosPage() {
  
  const repos = await getRepos();

  return (
    <section className="portfolio" id="portfolio">
      
      {}
      <h2 className="text-4xl font-bold text-center mb-12">
        Últimos <span className="text-main-color">Projetos</span>
      </h2>

      {}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {}
        {repos.map(repo => (
          <div 
            key={repo.id} 
        
            className="bg-bg-02 p-6 rounded-lg shadow-lg hover:shadow-main-color/40 transition-shadow duration-300 flex flex-col justify-between"
          >
            <div>
              {}
              <h4 className="text-2xl font-semibold text-main-color mb-2">{repo.name}</h4>
              
              {}
              <p className="text-text-color mb-4">
                {repo.description || "Este projeto não tem uma descrição."}
              </p>
            </div>
            
            {}
            <a 
              href={repo.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn" 
            >
              Ver no GitHub
            </a>
          </div>
        ))}

        {}
        {repos.length === 0 && (
          <p className="text-center col-span-full">
            Nenhum projeto encontrado.
          </p>
        )}

      </div>
    </section>
  );
}