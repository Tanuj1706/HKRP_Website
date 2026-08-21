import https from 'https';

const G_SHEET_URL = "https://opensheet.elk.sh/1SVs-mGSWtH2AAEW3zoKTPJf_OGnGjF4bmnqzuLSkrds/Sheet1";

export default function handler(req, res) {
  https.get(G_SHEET_URL, (apiRes) => {
    let data = '';
    apiRes.on('data', (chunk) => { data += chunk; });
    apiRes.on('end', () => {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
      res.status(200).send(data);
    });
  }).on('error', (err) => {
    res.status(500).json({ error: err.message });
  });
}
