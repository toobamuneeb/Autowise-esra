
from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    app_name: str = "swifft-api"
    database_url: str = "postgresql+asyncpg://swifft:swifft@localhost:5432/swifft"
    jwt_secret: str = "change-me"
    jwt_alg: str = "HS256"
    access_token_expire_minutes: int = 30
    cors_origins: List[str] = ["http://localhost:5173"]
    class Config:
        env_file = ".env"

settings = Settings()
