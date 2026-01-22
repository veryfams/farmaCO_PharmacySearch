import React from "react";

function StockPill({ ok }) {
  return ok ? <span className="status ok">Stock OK</span> : <span className="status warn">Stock parcial</span>;
}

export default function ResultList({ data }) {
  if (!data) return <p className="muted">Aún no hay resultados. Ejecuta una búsqueda.</p>;
  const items = data.items || [];
  if (items.length === 0) return <p className="muted">Sin coincidencias.</p>;

  return (
    <div className="results">
      {items.map((p, idx) => (
        <article key={idx} className="result-card">
          <div className="result-top">
            <div>
              <div className="result-title">{p.pharmacyName}</div>
              <div className="result-sub">{p.address}</div>
            </div>

            <div className="result-meta">
              <span className="badge">{Number(p.distanceKM).toFixed(1)} km</span>
              <StockPill ok={p.hasCompleteStock} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
