import re
from openai import OpenAI
from ..config import settings

client = OpenAI(api_key=settings.openai_api_key)

SYSTEM_PROMPT = (
    "You are a friendly, concise AI assistant. "
    "You reply in English. "
    "At the end of every answer, you must include the emotion marker "
    "in the form EMOTION:<emotion>, where <emotion> is one of: "
    "happy, sad, angry, surprised, neutral. "
    "Do not explain the emotion marker."
)


def get_ai_reply(message: str, history: list[dict] | None = None) -> tuple[str, str]:
    messages: list[dict] = [
        {"role": "system", "content": SYSTEM_PROMPT}
    ]

    if history:
        messages.extend(history)

    messages.append({"role": "user", "content": message})

    completion = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        temperature=0.7,
    )

    full_reply = completion.choices[0].message.content.strip()

    # --- NEW: robust emotion parsing ---
    emotion = "neutral"

    m = re.search(r"EMOTION:\s*(\w+)", full_reply)
    if m:
        emotion = m.group(1).lower()
        # Remove the EMOTION tag from the visible text
        reply_text = re.sub(r"\s*EMOTION:\s*\w+\s*", "", full_reply).strip()
    else:
        reply_text = full_reply

    return reply_text, emotion
