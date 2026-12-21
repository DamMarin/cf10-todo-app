from typing import Any

import jwt
from fastapi.security import OAuth2AuthorizationCodeBearer

from app.core.config import settings

oauth2_scheme = OAuth2AuthorizationCodeBearer(
    authorizationUrl=f"{settings.keycloak_issuer}/protocol/openid-connect/auth",
    tokenUrl=f"{settings.keycloak_issuer}/protocol/openid-connect/token",
)

jwks_client = jwt.PyJWKClient(settings.keycloak_certs_url)

def decode_token(token: str) -> dict[str, Any]:
    signing_key = jwks_client.get_signing_key_from_jwt(token)
    return jwt.decode(
        token,
        signing_key,
        algorithms=["RS256"],
        issuer=settings.keycloak_issuer,
        audience="todo-api",
    )
