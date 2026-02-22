import { Navbar } from "./components/Navbar";
import Hero2 from "./components/Hero2";
import { Problem } from "./components/Problem";
import { Solution } from "./components/Solution";
import { Demo } from "./components/Demo";
import { Blueprint } from "./components/Blueprint";
import { Footer } from "./components/Footer";
import Companies from "./components/Companies"

export default function App() {
  return (
    <div className="size-full">
      <Navbar />
      <Hero2 />
      <Companies />
      <Problem />
      <Solution />
      <Blueprint />
      <Demo />
      <Footer />
    </div>
  );
}
