from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .party_rooms import router
app=FastAPI(title="Lang Luon Multiplayer")
app.add_middleware(CORSMiddleware,allow_origins=["https://phuoctri1603.github.io","http://localhost:5173"],allow_methods=["GET","POST"],allow_headers=["Content-Type"])
app.include_router(router)
@app.get("/health")
def health():
    return {"status":"ok","storage":"in_memory"}
