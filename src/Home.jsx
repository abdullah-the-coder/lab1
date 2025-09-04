import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <section style={styles.card}>
      <h2>Home</h2>
      <p style={{ fontSize: 18 }}>Counter: {count}</p>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setCount(c => c - 1)} style={styles.btn}>- Decrement</button>
        <button onClick={() => setCount(c => c + 1)} style={styles.btn}>+ Increment</button>
      </div>
    </section>
  );
}

const styles = {
  card: { padding: 16, border: "1px solid #eee", borderRadius: 12, marginBottom: 12 },
  btn: { padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd", cursor: "pointer" },
};
