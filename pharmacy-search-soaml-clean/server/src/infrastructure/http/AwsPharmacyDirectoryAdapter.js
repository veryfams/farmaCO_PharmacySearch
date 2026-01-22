import { IPharmacyDirectory } from "../../application/ports/IPharmacyDirectory.js";

export class AwsPharmacyDirectoryAdapter extends IPharmacyDirectory {
  constructor({ baseUrl }) {
    super();
    this.baseUrl = baseUrl;
  }

  async findPharmacies(criteria) {
    const url = `${this.baseUrl}/pharmacies/search`;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(criteria)
    });

    const text = await res.text();
    let data;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = { error: text };
    }

    if (!res.ok) {
      const msg = data?.error || data?.message || `HTTP ${res.status}`;
      throw new Error(msg);
    }

        // ✅ SoaML MessageType enforcement:
    // PharmacyDetail.location : GeoLocation (latitude, longitude)
    if (data?.items?.length) {
      data.items = data.items.map((p) => ({
        ...p,
        location:
          p.location && typeof p.location.latitude === "number" && typeof p.location.longitude === "number"
            ? p.location
            : criteria.userLocation
      }));
    }

    return data;
  }
}
