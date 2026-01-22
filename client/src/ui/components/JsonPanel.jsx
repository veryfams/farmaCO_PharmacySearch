import React, { useState } from "react";

export default function JsonPanel({ title, json }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="json-panel">
      <button className="json-head" onClick={() => setOpen((v) => !v)} type="button">
        <span>{title}</span>
        <span className="muted">{open ? "ocultar" : "ver"}</span>
      </button>

      {open && (
        <pre className="json">
{json ? JSON.stringify(json, null, 2) : "// vacío"}
        </pre>
      )}
    </div>
  );
}
