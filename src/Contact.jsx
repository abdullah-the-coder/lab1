export default function Contact() {
  return (
    <section style={styles.card}>
      <h2>Contact</h2>
      <p>
        This is a simple contact section with static text.
        You can reach us at: contact@example.com
      </p>
    </section>
  );
}

const styles = {
  card: { padding: 16, border: "1px solid #eee", borderRadius: 12, marginBottom: 12 },
};
