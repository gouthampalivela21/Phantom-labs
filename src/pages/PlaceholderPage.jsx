import { Link } from "react-router-dom";

export default function PlaceholderPage({ title, comingSoon = false }) {
  if (comingSoon) {
    return (
      <main className="placeholder-page placeholder-page--coming-soon">
        <h1>Coming soon</h1>
      </main>
    );
  }

  return (
    <main className="placeholder-page">
      <p className="eyebrow">Page in progress</p>
      <h1>{title}</h1>
      <p>This section is ready for its design step.</p>
      <Link className="text-link" to="/">Return home</Link>
    </main>
  );
}
