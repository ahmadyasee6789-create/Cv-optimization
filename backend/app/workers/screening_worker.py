from app.database.redis import redis_client
from app.services.screening_service import run_ai_screening
from app.workers.redis_queue import acknowledge, claim, requeue_inflight
import logging

logger = logging.getLogger(__name__)


def run_worker():
    print("AI screening worker started...")
    requeue_inflight("screening_jobs", "screening_jobs:processing")

    while True:
        try:
            payload = claim("screening_jobs", "screening_jobs:processing", timeout=30)

            if payload:
                application_id = payload

                application_id = int(application_id)

                print(
                    f"Processing application: {application_id}"
                )

                run_ai_screening(application_id)
                acknowledge("screening_jobs:processing", payload)

        except Exception:
            logger.exception("Screening worker error")


if __name__ == "__main__":
    run_worker()
