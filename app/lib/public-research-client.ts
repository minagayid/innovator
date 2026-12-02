import { lookupPaper, searchPapers } from "./research-index.ts";

const publicIndexes = new Set(["api.openalex.org", "api.crossref.org", "api.datacite.org"]);

/** Direct, anonymous requests for the explicit public search form during a server outage. */
export function publicIndexFetch(request: typeof fetch = fetch): typeof fetch {
  return (input, options) => {
    const url = new URL(input instanceof Request ? input.url : input);
    if (url.protocol !== "https:" || !publicIndexes.has(url.host) || url.username || url.password) {
      return Promise.reject(new Error("This public research index is unavailable."));
    }
    return request(url, {
      signal: options?.signal,
      headers: { Accept: "application/json" },
      credentials: "omit",
      referrerPolicy: "no-referrer",
      mode: "cors",
    });
  };
}

export function searchPublicIndexes(query: string) {
  return searchPapers(query, publicIndexFetch());
}

export function lookupPublicIndexes(input: string) {
  return lookupPaper(input, publicIndexFetch());
}
