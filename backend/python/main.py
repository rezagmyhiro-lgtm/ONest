from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI(title="ONEst Catalogue API")
class Film(BaseModel):
    id: str
    title: str
    genre: str
@app.get("/health")
def health():
    return {"status": "ok", "service": "ONEst"}
@app.get("/films", response_model=list[Film])
def films():
    return [
        Film(id="demo-01", title="میان ستاره‌ای", genre="علمی‌تخیلی"),
        Film(id="demo-02", title="سایه‌های پنهان", genre="معمایی"),
        Film(id="demo-03", title="آخرین افق", genre="ماجراجویی"),
    ]