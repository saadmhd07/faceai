.PHONY: backend frontend

backend:
	cd backend && uvicorn app.main:app --reload --port 8000

frontend:
	cd frontend/src && python -m http.server 5173
