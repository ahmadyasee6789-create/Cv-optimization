import redis
from app.core.config import REDIS_HOST, REDIS_PORT

redis_client = redis.Redis(
    host=REDIS_HOST,
    port=REDIS_PORT,
    decode_responses=True
)

redis_client.publish(
    "cv_analysis",
    "Resume 46 analysis completed"
)

print("Message sent")
