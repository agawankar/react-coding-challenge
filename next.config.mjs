/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain HTML files, so any static host can serve the site
  output: 'export',
  trailingSlash: true,
  // GitHub Pages serves the site from /<repository name>
  basePath: process.env.BASE_PATH || undefined,
  // Stops next dev from writing an AGENTS.md file into the project
  agentRules: false,
  experimental: { agentUpgrade: false },
}

export default nextConfig
