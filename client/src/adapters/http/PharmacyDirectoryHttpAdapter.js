import { IPharmacyDirectoryPort } from "../../application/ports/IPharmacyDirectoryPort.js";

export class PharmacyDirectoryHttpAdapter extends IPharmacyDirectoryPort {
  constructor({ baseUrl }) {
    super();
    this.baseUrl = baseUrl;
  }

  async findPharmacies(criteria) {
    const r = await fetch(`${this.baseUrl}/api/pharmacies/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(criteria)
    });

    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data?.error || "Search failed");
    return data;
  }
}
