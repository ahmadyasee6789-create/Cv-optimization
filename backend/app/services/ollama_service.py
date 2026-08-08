
from app.core.config import OLLAMA_HOST, OLLAMA_MODEL
from ollama import Client


client=Client(host=OLLAMA_HOST)

def generate(prompt:str):
    try:
       response=client.chat(
           model=OLLAMA_MODEL,
           messages=[{
               "role":"user",
               "content":prompt
           }]
       )
       return response["message"]["content"]
    except Exception as e:
        raise RuntimeError("Failed to communicate with Ollama") from e
