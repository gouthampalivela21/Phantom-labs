import { Link } from "react-router-dom";

export default function PlaceholderPage({ title }) {
  return (
    <main className="placeholder-page">
      <p className="eyebrow">Page in progress</p>
      <h1>{title}</h1>
      <p>This section is ready for its design step.</p>
      <Link className="text-link" to="/">Return home</Link>
    </main>
  );
}
