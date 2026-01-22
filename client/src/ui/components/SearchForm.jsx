import React, { useEffect, useState } from "react";

const defaultState = {
  prescriptionCode: "RX-DEMO-0001",
  userLocation: { latitude: -2.90055, longitude: -79.00453 },
  searchRadiusKM: 5
};

export default function SearchForm({ onSubmit, loading }) {
  const [form, setForm] = useState(defaultState);
  const [useGeo, setUseGeo] = useState(false);

  useEffect(() => {
    if (!useGeo) return;
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((f) => ({
          ...f,
          userLocation: {
            latitude: Number(pos.coords.latitude.toFixed(6)),
            longitude: Number(pos.coords.longitude.toFixed(6))
          }
        }));
      },
      () => {},
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, [useGeo]);

  function update(path, value) {
    setForm((prev) => {
      const next = structuredClone(prev);
      const parts = path.split(".");
      let ref = next;
      for (let i = 0; i < parts.length - 1; i++) ref = ref[parts[i]];
      ref[parts[parts.length - 1]] = value;
      return next;
    });
  }

  function submit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-row">
        <label>
          Prescription Code
          <input
            value={form.prescriptionCode}
            onChange={(e) => update("prescriptionCode", e.target.value)}
            placeholder="RX-XXXX"
          />
        </label>
      </div>

      <div className="form-grid">
        <label>
          Latitude
          <input
            value={form.userLocation.latitude}
            onChange={(e) => update("userLocation.latitude", Number(e.target.value))}
            type="number"
            step="0.000001"
          />
        </label>

        <label>
          Longitude
          <input
            value={form.userLocation.longitude}
            onChange={(e) => update("userLocation.longitude", Number(e.target.value))}
            type="number"
            step="0.000001"
          />
        </label>

        <label>
          Radius (KM)
          <input
            value={form.searchRadiusKM}
            onChange={(e) => update("searchRadiusKM", Number(e.target.value))}
            type="number"
            min="1"
            max="50"
          />
        </label>
      </div>

      <div className="form-actions">
        <label className="toggle">
          <input type="checkbox" checked={useGeo} onChange={(e) => setUseGeo(e.target.checked)} />
          <span>Usar mi ubicación (GPS)</span>
        </label>

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Buscando..." : "Buscar farmacias"}
        </button>
      </div>

      <div className="hint">
        MessageType: <span className="pill">SearchCriteria</span>
      </div>
    </form>
  );
}
