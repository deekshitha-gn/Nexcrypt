"""
main.py - the entry point of the GHOST PAPER backend.

This file creates the FastAPI app, turns on CORS so the React frontend
can talk to it, and (later) plugs in all the routers.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# ---------------------------------------------------------------
# 1. Create the application
# The title, description and version appear at the top of /docs.
# ---------------------------------------------------------------
app = FastAPI(
    title="GHOST PAPER API",
    description="Secure and Traceable Examination Ecosystem",
    version="1.0.0",
)

# ---------------------------------------------------------------
# 2. CORS (Cross-Origin Resource Sharing)
# Browsers block a website from calling an API on a different
# address unless the API allows it. Our React app runs on
# http://localhost:5173 and this API runs on http://localhost:8000,
# so we must explicitly allow the frontend's address.
# ---------------------------------------------------------------
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",  # same app, reached via the other local address
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,     # only these frontends are allowed
    allow_credentials=True,    # allow cookies / auth headers
    allow_methods=["*"],       # GET, POST, PUT, DELETE, ...
    allow_headers=["*"],       # Authorization, Content-Type, ...
)

# ---------------------------------------------------------------
# 3. Routers (added in later steps)
# Each router lives in its own file inside the routers/ folder.
# When a router is ready, remove the "#" from its two lines.
# "prefix" puts every URL of that router under one path, e.g.
# /api/auth/login. "tags" groups them nicely in /docs.
# ---------------------------------------------------------------
# from routers import auth, users, questions, setters, centres, papers
#
# app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
# app.include_router(users.router, prefix="/api/users", tags=["Users"])
# app.include_router(questions.router, prefix="/api/questions", tags=["Questions"])
# app.include_router(setters.router, prefix="/api/setters", tags=["Setters"])
# app.include_router(centres.router, prefix="/api/centres", tags=["Centres"])
# app.include_router(papers.router, prefix="/api/papers", tags=["Papers"])


# ---------------------------------------------------------------
# 4. Basic endpoints
# ---------------------------------------------------------------
@app.get("/", tags=["General"])
def root():
    """Welcome message - confirms the server is running."""
    return {"message": "Welcome to the GHOST PAPER API"}


@app.get("/api/health", tags=["General"])
def health_check():
    """Health check - the frontend or teammates can call this to see if the backend is alive."""
    return {
        "status": "ok",
        "service": "GHOST PAPER API",
        "version": "1.0.0",
    }