import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

function App() {
  return (
    <main className="min-h-screen bg-background selection:bg-foreground/10">
      <Navbar />
      <Hero />
    </main>
  );
}

export default App;
