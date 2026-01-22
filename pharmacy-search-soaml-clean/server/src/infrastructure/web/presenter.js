import { ISearchResult } from "../../application/ports/ISearchResult.js";

export class HttpSearchResultPresenter extends ISearchResult {
  constructor(res) {
    super();
    this.res = res;
  }

  onResultsReceived(list) {
    return this.res.status(200).json(list);
  }

  onSearchFailed(errorMessage) {
    return this.res.status(400).json({ error: errorMessage });
  }
}
