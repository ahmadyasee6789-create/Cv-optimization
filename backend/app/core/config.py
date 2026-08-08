from dotenv import load_dotenv
import os
load_dotenv()
DATABASE_URL= os.getenv("DATABASE_URL")
OLLAMA_HOST=os.getenv("OLLAMA_HOST")
OLLAMA_MODEL=os.getenv("OLLAMA_MODEL")