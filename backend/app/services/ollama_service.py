
from app.core.config import OLLAMA_HOST, OLLAMA_MODEL
from ollama import Client
import time


from app.core.config import OLLAMA_TIMEOUT_SECONDS, OLLAMA_RETRIES

client=Client(host=OLLAMA_HOST, timeout=OLLAMA_TIMEOUT_SECONDS)

def generate(prompt:str):
    last_error = None
    for attempt in range(OLLAMA_RETRIES):
        try:
            response = client.chat(
                model=OLLAMA_MODEL,
                messages=[{"role": "user", "content": prompt}],
            )
            return response["message"]["content"]
        except Exception as exc:
            last_error = exc
            if attempt + 1 < OLLAMA_RETRIES:
                time.sleep(0.5 * (2 ** attempt))
    raise RuntimeError("Failed to communicate with Ollama after retries") from last_error
