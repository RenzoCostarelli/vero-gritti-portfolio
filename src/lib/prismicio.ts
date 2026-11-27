import * as prismic from "@prismicio/client";
import type {
  ContactPageDocument,
  HomeDocument,
  NavegacionDocument,
  PortfolioDocument,
  PortfolioPageDocument,
} from "../types/prismic";

export const repositoryName =
  import.meta.env.PRISMIC_REPOSITORY_NAME ?? "";

export const DEFAULT_PRISMIC_LANG = "es-ar";

export function linkResolver(doc: { type: string; uid?: string | null }): string {
  if (doc.type === "portfolio" && doc.uid) {
    return `/portfolio/${doc.uid}`;
  }
  return "/";
}

export function createClient(config: prismic.ClientConfig = {}) {
  return prismic.createClient(repositoryName, config);
}

/** Fetches the `home` singleton in `lang`, falling back to the master locale if it isn't translated yet. */
export async function getHomeDocument(
  client: ReturnType<typeof createClient>,
  lang: string,
): Promise<HomeDocument> {
  try {
    return await client.getSingle<HomeDocument>("home", { lang });
  } catch (error) {
    if (lang === DEFAULT_PRISMIC_LANG) throw error;
    return client.getSingle<HomeDocument>("home", {
      lang: DEFAULT_PRISMIC_LANG,
    });
  }
}

/** Fetches all `portfolio` documents in `lang`, falling back to the master locale if none are translated yet. */
export async function getPortfolioDocuments(
  client: ReturnType<typeof createClient>,
  lang: string,
): Promise<PortfolioDocument[]> {
  const docs = await client.getAllByType<PortfolioDocument>("portfolio", {
    lang,
  });
  if (docs.length > 0 || lang === DEFAULT_PRISMIC_LANG) return docs;
  return client.getAllByType<PortfolioDocument>("portfolio", {
    lang: DEFAULT_PRISMIC_LANG,
  });
}

/** Fetches the `navegacion` singleton in `lang`, falling back to the master locale if it isn't translated yet. */
export async function getNavegacionDocument(
  client: ReturnType<typeof createClient>,
  lang: string,
): Promise<NavegacionDocument> {
  try {
    return await client.getSingle<NavegacionDocument>("navegacion", { lang });
  } catch (error) {
    if (lang === DEFAULT_PRISMIC_LANG) throw error;
    return client.getSingle<NavegacionDocument>("navegacion", {
      lang: DEFAULT_PRISMIC_LANG,
    });
  }
}

/** Fetches the `portfolio_page` singleton in `lang`, falling back to the master locale if it isn't translated yet. */
export async function getPortfolioPageDocument(
  client: ReturnType<typeof createClient>,
  lang: string,
): Promise<PortfolioPageDocument> {
  try {
    return await client.getSingle<PortfolioPageDocument>("portfolio_page", {
      lang,
    });
  } catch (error) {
    if (lang === DEFAULT_PRISMIC_LANG) throw error;
    return client.getSingle<PortfolioPageDocument>("portfolio_page", {
      lang: DEFAULT_PRISMIC_LANG,
    });
  }
}

/** Fetches the `contact_page` singleton in `lang`, falling back to the master locale if it isn't translated yet. */
export async function getContactPageDocument(
  client: ReturnType<typeof createClient>,
  lang: string,
): Promise<ContactPageDocument> {
  try {
    return await client.getSingle<ContactPageDocument>("contact_page", {
      lang,
    });
  } catch (error) {
    if (lang === DEFAULT_PRISMIC_LANG) throw error;
    return client.getSingle<ContactPageDocument>("contact_page", {
      lang: DEFAULT_PRISMIC_LANG,
    });
  }
}
