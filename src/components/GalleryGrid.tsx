import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  { src: 'https://cdn1-production-images-kly.akamaized.net/V7jmao3BReTGkbFYbu6nD3b5vVQ=/1280x720/smart/filters:quality(75):strip_icc()/kly-media-production/medias/3915218/original/084929300_1643183294-SAVE_20220126_104952.jpg', alt: 'Stasiun Surabaya Gubeng', title: 'Stasiun Surabaya Gubeng' },
  { src: 'https://lingkarwilis.com/wp-content/uploads/2025/04/IMG-20250408-WA0028.jpg', alt: 'Stasiun Ngadiluwih', title: 'Stasiun Ngadiluwih' },
  { src: 'https://travelspromo.com/wp-content/uploads/2021/12/Area-tepi-pantai-sine-berpasir-putih.jpg', alt: 'Pantai Sine', title: 'Pantai Sine' },
  { src: 'https://assets.promediateknologi.id/crop/0x0:0x0/1200x0/webp/photo/p3/213/2025/07/17/monumen-simpang-lima-gumul-kediri-3871309296.jpg', alt: 'Simpang Lima Gumul', title: 'Simpang Lima Gumul' },
  { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800', alt: 'Kuliner Malam', title: 'Kuliner Malam' },
  { src: 'https://api.duniagames.co.id/api/content/upload/file/13369791971671705502.jpg', alt: 'Waktu Bersama', title: 'Waktu Bersama' },
];

const GalleryGrid: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const handlePrevious = () => {
    if (selectedImage === null) return;
    setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1);
  };

  const handleNext = () => {
    if (selectedImage === null) return;
    setSelectedImage(selectedImage === images.length - 1 ? 0 : selectedImage + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (selectedImage === null) return;
    if (e.key === 'ArrowLeft') handlePrevious();
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'Escape') setSelectedImage(null);
  };

  return (
    <section id="gallery" className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl text-dark-brown mb-4">Galeri Perjalanan</h2>
        <div className="w-24 h-1 bg-brown mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <div 
            key={index} 
            className="group relative h-72 overflow-hidden rounded-2xl shadow-lg cursor-pointer"
            onClick={() => setSelectedImage(index)}
          >
            <img 
              src={image.src} 
              alt={image.alt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <h3 className="text-white font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                {image.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-brown transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>

          <button 
            className="absolute left-4 text-white hover:text-brown transition-colors"
            onClick={(e) => { e.stopPropagation(); handlePrevious(); }}
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <button 
            className="absolute right-4 text-white hover:text-brown transition-colors"
            onClick={(e) => { e.stopPropagation(); handleNext(); }}
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          <div className="max-w-5xl max-h-[90vh] relative" onClick={(e) => e.stopPropagation()}>
            <img 
              src={images[selectedImage].src} 
              alt={images[selectedImage].alt}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
            <p className="text-white text-center mt-4 text-xl font-medium">
              {images[selectedImage].title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default GalleryGrid;
