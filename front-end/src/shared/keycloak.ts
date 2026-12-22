import Keycloak from "keycloak-js"

export const keycloak = new Keycloak({
    url: import.meta.env.VITE_KEYCLOAK_URL,
    realm: import.meta.env.VITE_KEYCLOAK_REALM,
    clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID
})


export async function authFetch(url: string, options: RequestInit = {}){
    await keycloak.updateToken(30).catch(() => keycloak.login())

    return fetch(url, {
        ...options,
        headers: { ...options.headers , Authorization: `Bearer ${keycloak.token}`}
    })
}