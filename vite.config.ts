import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import https from 'https'

const G_SHEET_URL = "https://opensheet.elk.sh/1SVs-mGSWtH2AAEW3zoKTPJf_OGnGjF4bmnqzuLSkrds/Sheet1";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'api-jobs-proxy',
      configureServer(server) {
        server.middlewares.use('/api/jobs', (_req, res) => {
          https.get(G_SHEET_URL, (apiRes) => {
            let data = '';
            apiRes.on('data', (chunk) => { data += chunk; });
            apiRes.on('end', () => {
              res.setHeader('Content-Type', 'application/json');
              res.setHeader('Access-Control-Allow-Origin', '*');
              res.end(data);
            });
          }).on('error', (err) => {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err.message }));
          });
        });
      }
    }
  ]
})
