import { Link } from "react-router-dom";
import type { Route } from "../../types";
import { computeFare, peso } from "../../utils/data";

export default function ItemCard({ route }: { route: Route }) {
  return (
    <article className="card route-card">
      <span className="type">{route.type}</span>
      <h3>{route.name}</h3>
      <div className="fare">{peso(computeFare(route, route.km))}</div>
      <p className="meta">{route.km} km · Discounted: {peso(computeFare(route, route.km, true))}</p>
      <p className="meta">Base ₱{route.base} for first {route.freeKm} km, +₱{route.perKm}/km</p>
      <Link className="btn btn-dark btn-sm" to={`/create?route=${route.id}`}>Report an issue</Link>
    </article>
  );
}
