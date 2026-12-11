export const sections = [
  { slug: 'restaurantes', title: 'Eat & drink', description: 'Paella, tapas, coffee and cocktails, sorted by neighbourhood.', icon: 'food', tint: 'peach' },
  { slug: 'barrios', title: 'Neighbourhoods', description: 'From the waterfront to Russafa and the old town.', icon: 'map', tint: 'sand' },
  { slug: 'playas', title: 'Beaches', description: 'Urban promenades, dunes and quieter stretches of coast.', icon: 'sun', tint: 'blue' },
  { slug: 'museos', title: 'Museums & monuments', description: 'Art, ceramics and València’s historic buildings.', icon: 'museum', tint: 'blue' },
  { slug: 'mercados', title: 'Markets', description: 'Fresh produce, an esmorzaret and market-day favourites.', icon: 'basket', tint: 'peach' },
  { slug: 'actividades', title: 'Things to do', description: 'Day plans, city walks and a trip to L’Albufera.', icon: 'walk', tint: 'sand' },
  { slug: 'eventos', title: 'What’s on', description: 'Festivals, races and where to check the local calendar.', icon: 'calendar', tint: 'sand' },
  { slug: 'transporte', title: 'Getting here & around', description: 'Airport, train stations and buses between the beach and city.', icon: 'bus', tint: 'blue' },
  { slug: 'preguntas-frecuentes', title: 'Guest FAQs', description: 'Groceries, taxis, equipment for children and local services.', icon: 'help', tint: 'peach' },
];

export function route(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export function guideRoute(path = '') {
  return route(`guia/${path}`);
}
