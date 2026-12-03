import path from 'node:path';

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Minimal server bundle for the Docker image (Bloco C).
  output: 'standalone',
  poweredByHeader: false,
  sassOptions: {
    // Lets modules write `@use 'mixins' as *;` instead of long relative paths.
    loadPaths: [path.join(import.meta.dirname, 'src/styles')],
  },
};

export default nextConfig;
