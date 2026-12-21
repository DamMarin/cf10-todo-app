from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")

    database_url: str

    cors_origins: list[str] = ["http://localhost:5173"]

    keycloak_issuer: str = "http://localhost:8080/realms/todo"
    keycloak_certs_url: str = "http://localhost:8080/realms/todo/protocol/openid-connect/certs"

settings = Settings()
