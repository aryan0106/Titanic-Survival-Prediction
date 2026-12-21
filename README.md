# Titanic Survival Prediction (Demo)

A minimal full‑stack example that shows a React frontend and a FastAPI backend.  
The app does **not** require any external data files or ML models; a tiny heuristic
function is used for live predictions.

## Project Structure
```
frontend/
  src/
    App.jsx          <-- interactive React component
    main.jsx         <-- renders App
  index.html
  package.json
backend/
  main.py            <-- FastAPI service with a dummy model
  requirements.txt
README.md
```

## Running locally

### Frontend
```bash
cd frontend
npm install        # installs react, react-dom, vite
npm run dev        # http://localhost:5173
```

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload   # http://localhost:8000
```

The frontend works standalone (it uses its own simple heuristic).  
If you want the React UI to call the backend, change the `predict` function in
`App.jsx` to POST to `http://localhost:8000/api/v1/predict`.

## Security & Production Notes
- This demo contains no secrets.
- For production, replace the heuristic with a real trained model
  (e.g., scikit‑learn pipeline serialized with joblib) and load it in
  `backend/main.py`.
- Serve the frontend through a static file server (e.g., Nginx) and place the
  API behind a reverse proxy with TLS.