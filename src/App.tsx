import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MenuSection } from "./components/Menu/MenuSection";
import { Events } from "./components/Events";
import { Footer } from "./components/Footer";
import "./styles/globals.css";

function App() {
  return (
    <div className="min-h-screen bg-coffee-950">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <Events />
      </main>
      <Footer />
    </div>
  );
}

export default App;
