import Home from "./Home";
import About from "./About";
import Contact from "./Contact";


function App() {
  return (
    <main style={styles.container}>
      <h1 style={{ marginBottom: 16 }}>My First Vite + React App</h1>
      <Home />
      <About />
      <Contact />
    </main>
  );
}

const styles = {
  container: {
    maxWidth: 720,
    margin: "24px auto",
    padding: 16,
    fontFamily: "system-ui, Arial, sans-serif",
    lineHeight: 1.5,
  },
};

export default App;
