// Public constants that can be used on both client and server

export const GITHUB_ORG = 'SEODashboard';
export const GITHUB_REPO = 'seo-dashboard';  // Main code repo
export const GITHUB_RELEASES_REPO = 'releases';  // Separate releases repo

export const GITHUB_URLS = {
  org: `https://github.com/${GITHUB_ORG}`,
  repo: `https://github.com/${GITHUB_ORG}/${GITHUB_REPO}`,
  releases: `https://github.com/${GITHUB_ORG}/${GITHUB_RELEASES_REPO}`,
  releasesApi: `https://api.github.com/repos/${GITHUB_ORG}/${GITHUB_RELEASES_REPO}`,
  issues: `https://github.com/${GITHUB_ORG}/${GITHUB_REPO}/issues`,
  discussions: `https://github.com/${GITHUB_ORG}/${GITHUB_REPO}/discussions`,
  sponsor: `https://github.com/sponsors/${GITHUB_ORG}`,
  deploy: `https://vercel.com/new/clone?repository-url=https://github.com/${GITHUB_ORG}/${GITHUB_REPO}&env=DATABASE_URL,DIRECT_URL,NEXTAUTH_SECRET,ENCRYPTION_KEY&envDescription=Required%20environment%20variables&envLink=https://github.com/${GITHUB_ORG}/${GITHUB_REPO}%23environment-variables`,
};

export const CONTACT_EMAIL = 'hello@seodashboard.app';
export const SETUP_EMAIL = 'setup@seodashboard.app';
