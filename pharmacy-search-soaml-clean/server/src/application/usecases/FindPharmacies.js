import { PharmacyList } from "../../domain/messages/PharmacyList.js";

export class FindPharmacies {
  constructor({ pharmacyDirectory }) {
    this.pharmacyDirectory = pharmacyDirectory;
  }

  // ✅ SoaML Operation (exactamente como el diagrama)
  async findPharmacies(criteria) {
    const raw = await this.pharmacyDirectory.findPharmacies(criteria);
    return raw instanceof PharmacyList ? raw : new PharmacyList(raw);
  }

  // ✅ Clean Architecture style (mantener compatibilidad interna)
  async execute(criteria) {
    return this.findPharmacies(criteria);
  }
}
