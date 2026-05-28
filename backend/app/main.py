from fastapi import FastAPI

app = FastAPI()

@app.get("/")
async def root():
    return {"message": "RoastMySite AI Backend Running"}