// SoaML: ISearchResult (ACK)
// onResultsReceived(list : PharmacyList)
// onSearchFailed(errorMessage : string)
export class ISearchResult {
  onResultsReceived(list) {
    throw new Error("Not implemented");
  }
  onSearchFailed(errorMessage) {
    throw new Error("Not implemented");
  }
}
