export const revalidate = 60; // ISR (Hybrid)

export default async function NewsPage() {
  const time = new Date().toLocaleTimeString();

  return (
    <main>
      <h1>News</h1>
      <p>This page uses Hybrid Rendering (ISR).</p>
      <p>Last generated at: {time}</p>
    </main>
  );
}
