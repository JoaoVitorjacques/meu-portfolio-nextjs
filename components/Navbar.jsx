import Link from 'next/link';
export default function Navbar() {
  return (
    <header>
      <Link href="/" className="logo">Portifolio</Link>

      {}
      <div className="nav">
        {/* Links atualizados para as páginas do Next.js */}
        <Link href="/">Início</Link>
        <Link href="/experiencia-profissional">Serviços</Link>
        <Link href="/projetos">Portfólio</Link>
        {}
        <Link href="/experiencia-academica">Acadêmica</Link>
        <Link href="/sobre">Sobre mim</Link>
      </div>

      {}
    </header>
  );
}