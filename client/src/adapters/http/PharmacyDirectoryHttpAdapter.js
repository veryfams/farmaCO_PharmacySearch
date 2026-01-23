import { IPharmacyDirectoryPort } from "../../application/ports/IPharmacyDirectoryPort.js";
import { postJson } from "./httpClient.js"; // ajusta el path real

export class PharmacyDirectoryHttpAdapter extends IPharmacyDirectoryPort {
  constructor({ baseUrl = "" } = {}) {
    super();
    this.baseUrl = baseUrl;
  }

  async findPharmacies(criteria) {
    // asegura que no quede doble slash si baseUrl es ""
    const url = `${this.baseUrl}/api/pharmacies/search`.replace(/\/{2,}/g, "/");

    // si baseUrl incluye http(s), el replace anterior te rompe "http://"
    // así que hacemos una versión segura:
    const finalUrl = this.baseUrl
      ? `${this.baseUrl.replace(/\/$/, "")}/api/pharmacies/search`
      : "/api/pharmacies/search";

    return postJson(finalUrl, criteria);
  }
}
