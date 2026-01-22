import React from "react";

export default function Header() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          {/* LOGO MARK (icono) */}
          <div className="brand-mark" title="FarmaCo">
            {/* Si no existe el archivo, igual no rompe */}
            <img
              src="/brand/logo-mark.png"
              alt="FarmaCo mark"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>

          <div className="brand-text">
            <div className="brand-title">FarmaCo</div>
            <div className="brand-sub">Pharmacy Search • SoaML </div>
            {/* LOGO FULL (horizontal) */}
            <img
              className="brand-logo"
              src="/brand/logo-full.png"
              alt="FarmaCo logo"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>
        </div>

        <div className="right">
          <span className="chip teal"><strong>SoaML</strong> Interface</span>
          <span className="chip orange"><strong>DTO</strong> MessageTypes</span>
          <span className="chip">BFF → AWS</span>
        </div>
      </div>
    </header>
  );
}
