export default function Home() {
  return (
    <main style={{ padding: "2rem", maxWidth: 640, margin: "0 auto" }}>
      <h1>Hello from Next.js</h1>
      <p>This is a simple Next.js app running in the sandbox.</p>
      <p>Current server time: {new Date().toISOString()}</p>
    </main>
  );
}
