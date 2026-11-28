import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap empty">
      <div className="overline">404</div>
      <h1>Game not found</h1>
      <p>Pick another game from the library.</p>
      <Link className="primary" href="/games">
        Find a game
      </Link>
    </div>
  );
}
