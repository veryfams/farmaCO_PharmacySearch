import React, { useMemo, useState } from "react";
import Header from "./ui/components/Header.jsx";
import SearchForm from "./ui/components/SearchForm.jsx";
import ResultList from "./ui/components/ResultList.jsx";
import JsonPanel from "./ui/components/JsonPanel.jsx";

import { PharmacyDirectoryHttpAdapter } from "./adapters/http/PharmacyDirectoryHttpAdapter.js";
import { FindPharmacies } from "./application/usecases/FindPharmacies.js";

const BFF_BASE = "http://localhost:5050";

export default function App() {
  const [lastRequest, setLastRequest] = useState(null);
  const [lastResponse, setLastResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalFound = useMemo(
    () => lastResponse?.totalFound ?? (lastResponse?.items?.length ?? 0),
    [lastResponse]
  );

  // Wiring (Clean Architecture)
  const pharmacyDirectory = useMemo(
    () => new PharmacyDirectoryHttpAdapter({ baseUrl: BFF_BASE }),
    []
  );
  const findPharmacies = useMemo(
    () => new FindPharmacies({ pharmacyDirectory }),
    [pharmacyDirectory]
  );

  async function onSubmit(criteria) {
    setError("");
    setLoading(true);
    setLastRequest(criteria);
    setLastResponse(null);

    try {
      const data = await findPharmacies.execute(criteria);
      setLastResponse(data);
    } catch (e) {
      setError(e?.message || String(e));
    } finally {
      setLoading(false);
    }
  }

  function loadDemo() {
    onSubmit({
      prescriptionCode: "RX-DEMO-0001",
      userLocation: { latitude: -2.90055, longitude: -79.00453 },
      searchRadiusKM: 5
    });
  }

  return (
    <div>
      <Header />

      <main className="container">
        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">
            <div>
              <h1>Buscar farmacias cercanas (Pharmacy Search Service)</h1>
            
            </div>

            <div className="hero-actions">
              <button className="btn" type="button" onClick={loadDemo} disabled={loading}>
                Probar demo
              </button>
              <button
                className="btn-ghost"
                type="button"
                onClick={() => {
                  setLastRequest(null);
                  setLastResponse(null);
                  setError("");
                }}
                disabled={loading}
              >
                Limpiar
              </button>
            </div>
          </div>
        </section>

        <section className="grid">
          {/* LEFT */}
          <div className="card">
            <div className="card-head">
              <h2>Pharmacy Search</h2>
              <p className="muted">
                Provider: <span className="pill">IPharmacyDirectory</span> • Operation:{" "}
                <span className="pill">findPharmacies</span>
              </p>
            </div>

            <SearchForm onSubmit={onSubmit} loading={loading} />

            {error && (
              <div className="alert error">
                <strong>Error:</strong> {error}
              </div>
            )}

            {loading && (
              <div className="alert info">
                Consultando disponibilidad de farmacias… <span className="muted">•••</span>
              </div>
            )}

            <div className="divider" />

            <div className="section-title">
              <h3>Resultados</h3>
              <span className="badge">{totalFound} encontrados</span>
            </div>

            <ResultList data={lastResponse} />
          </div>

          {/* RIGHT */}
          <div className="card">
            <div className="card-head">
              <h2>Contratos (SoaML visible)</h2>
              <p className="muted">
                Request DTO: <span className="pill">SearchCriteria</span> • Response DTO:{" "}
                <span className="pill">PharmacyList</span>
              </p>
            </div>

            <JsonPanel title="SearchCriteria (request)" json={lastRequest} />
            <JsonPanel title="PharmacyList (response)" json={lastResponse} />
          </div>
        </section>

        <footer className="footer">
          FarmaCo Demo • Pharmacy Search UI 
        </footer>
      </main>
    </div>
  );
}
