import { SearchCriteria } from "../../domain/messages/SearchCriteria.js";

export class FindPharmacies {
  constructor({ pharmacyDirectory }) {
    this.pharmacyDirectory = pharmacyDirectory;
  }

  async execute(rawCriteria) {
    const criteria = new SearchCriteria(rawCriteria);
    return await this.pharmacyDirectory.findPharmacies(criteria);
  }
}
