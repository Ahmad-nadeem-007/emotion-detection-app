from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PORT: int = 8000
    ENV: str = "development"

    class Config:
        env_file = ".env"

settings = Settings()