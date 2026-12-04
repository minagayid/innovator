// Registers Innovator's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
//
// Innovator is a Next.js app, so there is no page script module to import: the read
// actions call the site's own same-origin API routes, and the write action drives the
// homepage search box through the DOM. Operations return {ok: false, reason} when
// they refuse input, before changing anything, and throw only on unexpected
// failures. A throw is reported as "unknown".
//
// The runtime calls the module's registerActions export.
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.getPageStateAction());
    actions.register(SiteActions.searchResearchAction());
    actions.register(SiteActions.searchPatentsAction());
    actions.register(SiteActions.getPatentLinksAction());
    actions.register(SiteActions.runSearchOnPageAction());
  }

  // -- page state ----------------------------------------------------------

  static getPageStateAction() {
    return {
      name: "get_page_state",
      description: "Read the current search query, the UI language, and how many result records are shown on this page. Call it before answering about results already shown, and again in each turn that needs it: the visitor can also use the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.getPageState,
    };
  }

  static getPageState() {
    const input = document.querySelector("#front-door-input");
    const query = input ? input.value.trim() : "";
    const language = document.documentElement.lang || "en";
    // Result records render as links to their source pages.
    const resultLinks = document.querySelectorAll('a[href*="doi.org"], a[href*="patents.google.com"], a[href*="pubmed"], a[href*="europepmc.org"], a[href*="arxiv.org"]');
    return { query, language, resultCount: resultLinks.length };
  }

  // -- research search -----------------------------------------------------

  static searchResearchAction() {
    return {
      name: "search_research",
      description: "Search the open research literature (OpenAlex, Crossref, Europe PMC, PubMed, CORE, arXiv) for a query. Returns sourced paper records with title, source and link, plus how many were found. Call it for research questions. Never invent a paper, a date or a link.",
      effect: "read",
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
      execute: SiteActions.searchResearch,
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
      totalResults: Array.isArray(data.results) ? data.results.length : papers.length,
      sources: data.sources || [],
      papers: papers.slice(0, 10).map((p) => ({
        title: p.title || "",
        source: p.source || "",
        url: p.url || p.doi || "",
        year: p.year || "",
      })),
      evidenceBoundary: data.evidenceBoundary || "",
    };
  }

  // -- patent search -------------------------------------------------------

  static searchPatentsAction() {
    return {
      name: "search_patents",
      description: "Search patent prior art for a query through the live patent index. Returns sourced patent records with title and link, or the index's own error state when it is down. Never invent a patent, a number, a date or a link.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["query"],
        properties: {
          query: {
            type: "string",
            minLength: 1,
            maxLength: 500,
            description: "The invention or topic to search prior art for.",
          },
        },
      },
      execute: SiteActions.searchPatents,
    };
  }

  static async searchPatents(args) {
    const response = await fetch(`/api/patent?q=${encodeURIComponent(args.query)}`);
    if (!response.ok) {
      return { ok: false, reason: `The patent search answered ${response.status}.` };
    }
    const data = await response.json();
    const patents = Array.isArray(data.patents) ? data.patents : [];
    const status = Array.isArray(data.sourceStatus) ? data.sourceStatus : [];
    const failed = status.filter((s) => !s.ok);
    return {
      query: data.query || args.query,
      patentCount: patents.length,
      sources: data.sources || [],
      sourceStatus: status,
      patents: patents.slice(0, 10).map((p) => ({
        title: p.title || "",
        url: p.url || "",
        source: p.source || "",
      })),
      ...(patents.length === 0 && failed.length
        ? { ok: false, reason: failed.map((s) => `${s.source}: ${s.error || "unavailable"}`).join("; ") }
        : {}),
      evidenceBoundary: data.evidenceBoundary || "",
    };
  }

  // -- patent link-outs ----------------------------------------------------

  static getPatentLinksAction() {
    return {
      name: "get_patent_links",
      description: "Build patent search link-outs for a query (Google Patents, PATENTSCOPE, EPO Espacenet, USPTO PatentSearch). Returns links only, no live data. Call it when the live patent index is down, or when the visitor wants to check a patent source directly.",
      effect: "read",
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
      execute: SiteActions.getPatentLinks,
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

  // -- run a search on the page --------------------------------------------

  static runSearchOnPageAction() {
    return {
      name: "run_search_on_page",
      description: "Fill the homepage search box with the query and run the search, so the page updates visibly with the results. Call it only when the visitor asks to search, with the query they gave. Returns the query that was run. The visitor can undo it by clearing the box or typing a new query.",
      // "write" runs immediately. Use it only for changes the visitor can undo on the page.
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["query"],
        properties: {
          query: {
            type: "string",
            minLength: 1,
            maxLength: 500,
            description: "The query to run on the page.",
          },
        },
      },
      execute: SiteActions.runSearchOnPage,
    };
  }

  static runSearchOnPage(args) {
    const input = document.querySelector("#front-door-input");
    if (!input) {
      return { ok: false, reason: "The search box is not on this page." };
    }
    // React controls the textarea, so set the value through the native setter
    // and dispatch an input event the framework sees.
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
    setter.call(input, args.query);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const form = input.closest("form");
    if (form) {
      if (typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else {
        form.submit();
      }
    } else {
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    }
    return { ok: true, query: args.query };
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
