// src/api/entriesService.js
import { callApi } from "./wrapper";

/**
 * Fetch paginated entry-exit records.
 * payload: { siteId, fromUtc, toUtc, pageNumber, pageSize }
 */
export async function fetchEntries(domain, payload) {
  return callApi(domain, "/api/analytics/entry-exit", "POST", payload);
}
