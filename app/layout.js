import { Inter } from "next/font/google";
import "./globals.css"; 
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Portfólio de João Vitor",
  description: "Meu portfólio profissional.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        {
          
        }
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" 
          rel="stylesheet" 
        />
        
        {}
        <link 
          href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' 
          rel='stylesheet' 
        />
      </head>
      {}
      <body className={inter.className}>
        {}
        <Navbar />
        {}
        <main>
          {children}
        </main>
        {}
        <Footer />

      </body>
    </html>
  );
}