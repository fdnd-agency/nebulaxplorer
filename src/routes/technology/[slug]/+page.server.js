const API = 'https://fdnd-agency.directus.app';

export async function load({ params, fetch }) {
  const response = await fetch(`${API}/items/nebula_xplorer_components?filter[slug][_eq]=${params.slug}`);
  const result = await response.json();
  const technology = result.data[0];

  return {
    technology: {
      ...technology,
      cover_image: technology.cover_image ? `${API}/assets/${technology.cover_image}` : null
    }
  };
}