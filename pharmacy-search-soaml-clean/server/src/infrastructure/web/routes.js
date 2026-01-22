import { validateSearchCriteria } from "./validate.js";
import { SearchCriteria } from "../../domain/messages/SearchCriteria.js";
import { FindPharmacies } from "../../application/usecases/FindPharmacies.js";
import { AwsPharmacyDirectoryAdapter } from "../http/AwsPharmacyDirectoryAdapter.js";
import { HttpSearchResultPresenter } from "./presenter.js";

export function createRoutes(app) {
  const baseUrl =
    process.env.PHARMACY_DIRECTORY_BASE ||
    "https://0yh2d1tkbh.execute-api.us-east-1.amazonaws.com/Prod";

  // Wiring (Clean Architecture)
  const pharmacyDirectory = new AwsPharmacyDirectoryAdapter({ baseUrl });
  const findPharmacies = new FindPharmacies({ pharmacyDirectory });

  app.get("/api/health", (req, res) => res.json({ ok: true }));

  // SoaML Contract: Pharmacy Search Service
  // Provider: IPHarmacyDirectory.findPharmacies(criteria: SearchCriteria)
  // Consumer ACK: ISearchResult.onResultsReceived(list) / onSearchFailed(msg)
  app.post("/api/pharmacies/search", async (req, res) => {
    const presenter = new HttpSearchResultPresenter(res);

    const err = validateSearchCriteria(req.body);
    if (err) return presenter.onSearchFailed(err);

    try {
      const criteria = new SearchCriteria(req.body); // DTO->MessageType
      const list = await findPharmacies.findPharmacies(criteria);
      return presenter.onResultsReceived(list);
    } catch (e) {
      return presenter.onSearchFailed(e?.message || String(e));
    }
  });
}
