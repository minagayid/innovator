// The actions Innovator shares with other agent sites, through its action bridge.
// The build names this file in bridge/agent-manifest.json. When another site's
// assistant calls this site, the bridge loads it in a hidden frame on this site's
// origin, which has no page. Only the names in the manifest's "actions.agentTools"
// reach a partner's agents.
//
// The shared reads call the site's own same-origin API routes, so they need no page
// and no React state. They return only public sourced records and public URLs.
// No write is shared.
class BridgeActions {
  /**
   * Every site on the web, for a read that returns only what the public page shows:
   * sourced research records and public patent links. These reads return no private
   * data, so any agent site may call them.
   */
  static EVERY_SITE = ["*"];

  /**
   * Register the shared reads with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(BridgeActions.searchResearchAction());
    actions.register(BridgeActions.getPatentLinksAction());
  }

  static searchResearchAction() {
    return {
      // The page's own action has the same name and input, so the network's
      // instructions fit both.
      name: "search_research",
      description: "Search the open research literature (OpenAlex, Crossref, Europe PMC, PubMed, CORE, arXiv) for a query. Returns sourced paper records with title, source and link. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["query"],
        properties: {
          query: {
            type: "string",
            minLength: 1,
            maxLength: 500,
            description: "The research question or topic to search for.",
          },
        },
      },
      execute: BridgeActions.searchResearch,
    };
  }

  static async searchResearch(args) {
    const response = await fetch(`/api/research?q=${encodeURIComponent(args.query)}`);
    if (!response.ok) {
      return { ok: false, reason: `The research search answered ${response.status}.` };
    }
    const data = await response.json();
    const papers = Array.isArray(data.papers) ? data.papers : [];
    return {
      query: data.query || args.query,
      paperCount: papers.length,
      sources: data.sources || [],
      papers: papers.slice(0, 10).map((p) => ({
        title: p.title || "",
        source: p.source || "",
        url: p.url || p.doi || "",
        year: p.year || "",
      })),
    };
  }

  static getPatentLinksAction() {
    return {
      name: "get_patent_links",
      description: "Build patent search link-outs for a query (Google Patents, PATENTSCOPE, EPO Espacenet, USPTO PatentSearch). Returns links only, no live data. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["query"],
        properties: {
          query: {
            type: "string",
            minLength: 1,
            maxLength: 500,
            description: "The invention or topic to build patent search links for.",
          },
        },
      },
      execute: BridgeActions.getPatentLinks,
    };
  }

  static getPatentLinks(args) {
    const q = encodeURIComponent(args.query);
    return {
      query: args.query,
      links: [
        { name: "Google Patents", url: `https://patents.google.com/xhr/query?url=q%3D${q}` },
        { name: "Google Patents search", url: `https://patents.google.com/?q=${q}` },
        { name: "PATENTSCOPE", url: `https://patentscope.wipo.int/search/en/search.jsf?query=${q}` },
        { name: "EPO Espacenet", url: `https://worldwide.espacenet.com/patent/search?q=${q}` },
        { name: "USPTO PatentSearch", url: `https://ppubs.uspto.gov/pubwebapp/static/pages/ppubsbasic.html` },
      ],
    };
  }
}

// The bridge calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
