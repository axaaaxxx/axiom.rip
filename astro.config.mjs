import { defineConfig } from 'astro/config';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: 'https://axiom.rip',
  base: isGitHubPages ? '/axiom.rip' : '/',
});
