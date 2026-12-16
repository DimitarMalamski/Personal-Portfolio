/*
 * Where the site and its source live. Every absolute link to them is built
 * from here, so a new domain or a renamed repository is a one-line change.
 * (print.css spells the host out, since CSS can't import it; a unit test
 * keeps the two in step.)
 */

export const SITE_HOST = "dimitarmalamski.com";
export const SITE_URL = `https://${SITE_HOST}`;

export const REPO_URL = "https://github.com/DimitarMalamski/Personal-Portfolio";

/** A file or folder in the repository, as it is on main. */
export const repoFile = (path: string) => `${REPO_URL}/blob/main/${path}`;
