const API = 'https://fdnd-agency.directus.app';

export async function load({ params, fetch }) {
  const query = new URLSearchParams ({
    'filter[slug][_eq]': params.slug,
    fields: '*,cover_image.id,cover_image.width,cover_image.height'
  });

  const response = await fetch(
    `${API}/items/nebula_xplorer_components?${query}`
  );

  const result = await response.json();
  const technology = result.data[0];
  
  let imageOrientation = '';

  if (technology.cover_image) {
    if (technology.cover_image.width > technology.cover_image.height) {
      imageOrientation = 'landscape';
    } else {
      imageOrientation = 'portrait';
    }
  }

  return {
    technology: {
      ...technology,
      cover_image: technology.cover_image ? `${API}/assets/${technology.cover_image.id}` : null,
      imageOrientation
    }
  };
}