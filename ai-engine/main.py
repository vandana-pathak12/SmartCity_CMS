from fastapi import FastAPI
from pydantic import BaseModel
import random

app = FastAPI()

class ComplaintData(BaseModel):
    description: str

@app.post("/analyze")
async def analyze_complaint(data: ComplaintData):
    text = data.description.lower()
    
    # --- NLP Logic (Automated Categorization) ---
    category = "General"
    priority = "Medium"

    if any(word in text for word in ["light", "electricity", "power", "wire"]):
        category = "Electricity"
        priority = "High"
    elif any(word in text for word in ["water", "leak", "pipe", "drain"]):
        category = "Water Supply"
        priority = "Medium"
    elif any(word in text for word in ["garbage", "trash", "waste", "dustbin"]):
        category = "Sanitation"
        priority = "Low"
    elif any(word in text for word in ["road", "pothole", "street", "crack"]):
        category = "Public Works"
        priority = "High"

    # Mock CNN Verification Score (90% to 99% accuracy simulation)
    confidence = round(random.uniform(0.91, 0.99), 2)

    return {
        "category": category,
        "priority": priority,
        "confidence": confidence
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)