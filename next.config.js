/** @type {import('next').NextConfig} */
const nextConfig = {
  // `next dev` が AGENTS.md を自動生成しないようにする
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;
