import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Viewwork from "./components/Viewwork";
import About from "./components/About";

function App() {
  const [isDark, setIsDark] = useState(false);

  const handleToggle = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className={isDark ? "dark" : ""}>
      <Navbar isDark={isDark} />
      <Hero isDark={isDark} onToggle={handleToggle} />
      <Viewwork isDark={isDark} />
      <About isDark={isDark} />
    </div>
  );
}

export default App;
