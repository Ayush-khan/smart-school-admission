// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'

// export default defineConfig({
//   plugins: [react(), tailwindcss()],
// })

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules\/(react|react-dom)\//,
            },
            {
              name: "html2canvas",
              test: /node_modules\/html2canvas/,
            },
            {
              name: "vendor-ui",
              test: /node_modules\/(lucide-react|react-icons|@radix-ui)\//,
            },
            {
              name: "vendor",
              test: /node_modules/,
              minSize: 20000,
              maxSize: 300000,
            },
          ],
        },
      },
    },

    chunkSizeWarningLimit: 500,
  },
});
