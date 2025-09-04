import { useState } from "react";

export default function About() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateRandom = () => {
    const n = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(n);
  };

  return (
    <section style={styles.card}>
      <h2>About</h2>
      <button onClick={generateRandom} style={styles.btn}>Generate Random Number</button>
      {randomNumber !== null && <p style={{ marginTop: 10 }}>Random: {randomNumber}</p>}
    </section>
  );
}

const styles = {
  card: { padding: 16, border: "1px solid #eee", borderRadius: 12, marginBottom: 12 },
  btn: { padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd", cursor: "pointer" },
};
