from pydantic import BaseModel, Field


class ApplicationStatusUpdate(BaseModel):
    status: str = Field(min_length=1)

