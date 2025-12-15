export const dynamic = "force-dynamic"; // SSR

export default async function DashboardPage() {
  const time = new Date().toLocaleTimeString();

  return (
    <main>
      <h1>Dashboard</h1>
      <p>This page is dynamically rendered (SSR).</p>
      <p>Rendered at: {time}</p>
    </main>
  );
}
