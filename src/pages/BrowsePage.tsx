import { useMemo, useState, type FormEvent } from "react";
import ItemCard from "../components/cards/ItemCard";
import Button from "../components/common/Button";
import { useToast } from "../components/common/Toast";
import { ROUTES, computeFare, peso, routeById } from "../utils/data";

export default function BrowsePage() {
  const toast = useToast();
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("name");
  const [calcRoute, setCalcRoute] = useState(ROUTES[0].id);
  const [km, setKm] = useState("");
  const [discount, setDiscount] = useState(false);
  const [fare, setFare] = useState(0);

  const items = useMemo(() => {
    const list = ROUTES.filter((r) => (type === "All" || r.type === type) && r.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === "fare") list.sort((a, b) => computeFare(a, a.km) - computeFare(b, b.km));
    if (sort === "km") list.sort((a, b) => a.km - b.km);
    return list;
  }, [search, type, sort]);

  function compute(e: FormEvent) {
    e.preventDefault();
    const d = parseFloat(km);
    if (!d || d <= 0 || d > 50) return toast("Enter a distance between 0.1 and 50 km.", true);
    setFare(computeFare(routeById(calcRoute)!, d, discount));
  }

  return (
    <main id="main">
      <section className="page-header"><div className="container"><h1>Fare Guide</h1><p>Official sample fare matrix for local jeepney and tricycle routes.</p></div></section>
      <section className="section"><div className="container">
        <div className="card" style={{ marginBottom: "2.5rem" }}>
          <h2 className="section-title">Fare Calculator</h2>
          <form className="calc" onSubmit={compute}>
            <div className="field"><label htmlFor="calc-route">Route</label>
              <select id="calc-route" value={calcRoute} onChange={(e) => setCalcRoute(e.target.value)}>
                {ROUTES.map((r) => <option key={r.id} value={r.id}>{r.type}: {r.name}</option>)}
              </select></div>
            <div className="field"><label htmlFor="calc-km">Distance (km)</label>
              <input id="calc-km" type="number" step="0.1" min="0.1" placeholder="e.g. 6" value={km} onChange={(e) => setKm(e.target.value)} /></div>
            <div className="field"><label><input type="checkbox" checked={discount} onChange={(e) => setDiscount(e.target.checked)} /> Student / Senior / PWD (20% off)</label></div>
            <Button variant="dark" type="submit">Compute</Button>
          </form>
          <div className="calc-result" style={{ marginTop: "1rem" }} aria-live="polite">Estimated fare<strong>{peso(fare)}</strong></div>
        </div>
        <h2 className="section-title">All Routes</h2>
        <p className="lead" aria-live="polite">{items.length} route(s) found</p>
        <div className="toolbar">
          <input type="search" placeholder="Search route or barangay…" aria-label="Search routes" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select aria-label="Filter by vehicle" value={type} onChange={(e) => setType(e.target.value)}><option>All</option><option>Jeepney</option><option>Tricycle</option></select>
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="name">Sort: Default</option><option value="fare">Sort: Lowest fare</option><option value="km">Sort: Shortest distance</option>
          </select>
        </div>
        <div className="grid grid-3">
          {items.length ? items.map((r) => <ItemCard key={r.id} route={r} />) : <p className="empty">No routes match your search.</p>}
        </div>
      </div></section>
    </main>
  );
}
