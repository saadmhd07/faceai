from fastapi import APIRouter
from ..models.chat import ChatRequest, ChatResponse
from ..services.ai_service import get_ai_reply

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
def chat_endpoint(req: ChatRequest):
    reply, emotion = get_ai_reply(req.message, req.history or [])
    return ChatResponse(reply=reply, emotion=emotion)
