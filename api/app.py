from flask import Flask, jsonify
from flask_cors import CORS
import urllib.request
import json

app = Flask(__name__)
CORS(app)  # Enable CORS for the React app

SHEET_URL = "https://opensheet.elk.sh/1SVs-mGSWtH2AAEW3zoKTPJf_OGnGjF4bmnqzuLSkrds/Sheet1"

@app.route('/api/jobs', methods=['GET'])
def get_jobs():
    try:
        req = urllib.request.Request(SHEET_URL, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)
