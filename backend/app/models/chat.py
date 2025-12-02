from pydantic import BaseModel
from typing import List, Dict, Optional


class ChatRequest(BaseModel):
    message: str
    history: Optional[List[Dict]] = None  # [{role, content}, ...]


class ChatResponse(BaseModel):
    reply: str
    emotion: str
