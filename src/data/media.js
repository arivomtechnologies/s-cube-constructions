const asset = path => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const logo = asset('/assets/531d22c88fa3302b.png')
export const aboutImage = asset('/media/about.webp')
export const comparison = { before: asset('/media/before.webp'), after: asset('/media/after.webp') }

export const heroSlides = [
  { image: asset('/media/hero.webp'), alt: 'Modern villa at dusk with cantilevered terraces and amber-lit windows' },
  { image: asset('/media/villa.jpg'), alt: 'Contemporary residential architecture' },
  { image: asset('/media/interior.jpg'), alt: 'Light-filled, thoughtfully finished interior' },
  { image: asset('/media/residence.jpg'), alt: 'Refined architectural finishes in a contemporary residence' },
  { image: asset('/media/hero.webp'), video: asset('/media/study.mp4'), alt: 'A slow motion study of the villa at dusk' },
]

export const projects = [
  { title: 'The Canopy House', kind: 'Private residence', place: 'Chennai', image: asset('/media/hero.webp') },
  { title: 'Courtyard Residence', kind: 'Residential construction', place: 'Coimbatore', image: asset('/media/villa.jpg') },
  { title: 'The Quiet Edit', kind: 'Interior finishing', place: 'Chennai', image: asset('/media/interior.jpg') },
  { title: 'Villa at Dusk', kind: 'Architectural motion study', place: 'Concept film', image: asset('/media/hero.webp'), video: asset('/media/study.mp4') },
  { title: 'Palm Terrace', kind: 'Private residence', place: 'ECR', image: asset('/media/about.webp') },
  { title: 'The Open Studio', kind: 'Commercial fit-out', place: 'Chennai', image: asset('/media/workplace.jpg') },
  { title: 'Ivory House', kind: 'Home renovation', place: 'Coimbatore', image: asset('/media/facade.jpg') },
  { title: 'A New Foundation', kind: 'Site development', place: 'Tamil Nadu', image: asset('/media/site.jpg') },
]
