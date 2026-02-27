import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const galleryImages = [
  {
    src: '/assets/generated/gallery-classroom-1.dim_800x600.png',
    alt: 'Modern Computer Lab',
    category: 'Classroom',
    label: 'State-of-the-art Computer Lab',
  },
  {
    src: '/assets/generated/gallery-students-1.dim_800x600.png',
    alt: 'Students Learning',
    category: 'Students',
    label: 'Students in Practical Session',
  },
  {
    src: '/assets/generated/gallery-classroom-2.dim_800x600.png',
    alt: 'Computer Lab 2',
    category: 'Classroom',
    label: 'Well-equipped Training Room',
  },
  {
    src: '/assets/generated/gallery-classroom-1.dim_800x600.png',
    alt: 'Training Session',
    category: 'Students',
    label: 'Hands-on Training Session',
  },
  {
    src: '/assets/generated/gallery-students-1.dim_800x600.png',
    alt: 'Group Study',
    category: 'Students',
    label: 'Collaborative Learning Environment',
  },
  {
    src: '/assets/generated/gallery-classroom-2.dim_800x600.png',
    alt: 'Computer Lab 3',
    category: 'Classroom',
    label: 'Modern Infrastructure',
  },
];

const categories = ['All', 'Classroom', 'Students'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; label: string } | null>(null);

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <div>
      {/* Header */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white border-white/30 mb-4">Our Facilities</Badge>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Gallery
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Take a look at our modern facilities, computer labs, and students in action.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-white border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground shadow-card'
                    : 'bg-brand-pale text-primary border border-brand-light hover:bg-brand-light'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 section-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((image, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden shadow-card cursor-pointer card-hover"
                onClick={() => setLightboxImage(image)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-white font-semibold text-sm">{image.label}</p>
                  <span className="text-white/70 text-xs">{image.category}</span>
                </div>
                {/* Zoom Icon */}
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-card">
                  <ZoomIn size={16} className="text-primary" />
                </div>
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 text-primary text-xs font-semibold px-2.5 py-1 rounded-full shadow-xs">
                    {image.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-12 right-0 text-white hover:text-brand-light transition-colors"
              onClick={() => setLightboxImage(null)}
            >
              <X size={32} />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full rounded-2xl shadow-hero"
            />
            <p className="text-white text-center mt-4 font-medium">{lightboxImage.label}</p>
          </div>
        </div>
      )}
    </div>
  );
}
