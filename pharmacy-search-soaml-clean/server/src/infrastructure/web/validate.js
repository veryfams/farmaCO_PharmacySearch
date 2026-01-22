export function validateSearchCriteria(body) {
  if (!body || typeof body !== "object") return "Body must be a JSON object";

  if (!body.prescriptionCode) return "prescriptionCode is required";

  if (!body.userLocation || typeof body.userLocation !== "object")
    return "userLocation is required";

  if (typeof body.userLocation.latitude !== "number")
    return "userLocation.latitude must be a number";

  if (typeof body.userLocation.longitude !== "number")
    return "userLocation.longitude must be a number";

  if (typeof body.searchRadiusKM !== "number")
    return "searchRadiusKM must be a number";

  return null;
}
