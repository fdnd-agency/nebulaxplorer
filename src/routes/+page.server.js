const API = 'https://fdnd-agency.directus.app'

export async function load({ fetch }) {
    const res = await fetch(`${API}/items/nebula_xplorer_organizations`)
    const { data } = await res.json()

    return { organizations: data }
}
