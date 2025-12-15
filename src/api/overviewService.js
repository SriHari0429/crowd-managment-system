// src/api/overviewService.js
import { callApi } from "./wrapper";

/**
 * Each function now accepts `domain` as first arg.
 * returns { ok, status, data, error }
 */

export const fetchAverageDwell = (domain, payload) =>
  callApi(domain, "/api/analytics/dwell", "POST", payload);

export const fetchTodaysFootfall = (domain, payload) =>
  callApi(domain, "/api/analytics/footfall", "POST", payload);

export const fetchOccupancyTimeSeries = (domain, payload) =>
  callApi(domain, "/api/analytics/occupancy", "POST", payload);

export const fetchDemographics = (domain, payload) =>
  callApi(domain, "/api/analytics/demographics", "POST", payload);
