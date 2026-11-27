import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatCard from "../components/cards/StatCard";
import { getComplaints } from "../firebase/firestoreService";
import { ROUTES, computeFare, peso } from "../utils/data";
import type { Complaint } from "../types";

export default function HomePage() {
  const [list, setList] = useState<Complaint[]>([]);
  useEffect(() => { getComplaints().then(setList).catch(() => setList([])); }, []);
  return (
    <main id="main">
      <section className="hero"><div className="container hero-grid">
        <div>
          <h1>Know your fare.<br /><em>Speak up</em> when it's wrong.</h1>
          <p>Check official tricycle and jeepney fares in our town, compute your exact pasahe, and report overcharging or abusive drivers in minutes.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/browse">Check Fares</Link>
            <Link className="btn btn-outline" to="/create">File a Complaint</Link>
          </div>
        </div>
        <aside className="signboard" aria-label="Sample fares"><h2>Pasahe Ngayon</h2>
          <ul>{ROUTES.slice(0, 4).map((r) => <li key={r.id}><span>{r.destination}</span><span>{peso(computeFare(r, r.km))}</span></li>)}</ul>
        </aside>
      </div></section>
      <section className="section"><div className="container grid grid-3">
        <StatCard value={ROUTES.length} label="Registered routes" />
        <StatCard value={list.length} label="Complaints filed" />
        <StatCard value={list.filter((c) => c.status === "Resolved").length} label="Complaints resolved" />
      </div></section>
      <section className="section" style={{ paddingTop: 0 }}><div className="container">
        <h2 className="section-title">How it works</h2><p className="lead">Three simple steps for every commuter.</p>
        <div className="grid grid-3">
          {[["01", "Look up your route", "Search jeepney and tricycle routes and see the regular and discounted fare."],
            ["02", "Report a problem", "Overcharged or refused a ride? Fill out the complaint form with the plate number."],
            ["03", "Track the action", "Use your ticket number to follow your complaint until it's resolved."]].map(([n, t, d]) => (
            <article className="card" key={n}><div className="step-num">{n}</div><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </div></section>
    </main>
  );
}
