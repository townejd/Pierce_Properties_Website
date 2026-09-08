import React, { useEffect, useRef, useState } from 'react'
import { propertiesData } from '../assets/assets'
import { LuBedSingle, LuBath, LuCircleUser, LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'

const Stat = ({ icon, value, label }) => (
  <div className="flex items-center gap-2">
    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-900/10 text-gray-900">
      {icon}
    </span>
    <span className="text-sm text-[#1B1E1A]">
      <span className="font-semibold">{value}</span>{' '}
      <span className="text-[#5B5B54]">{label}</span>
    </span>
  </div>
)

const GAP_PX = 24 // keep in sync with the gap-6 class on the track below

const Properties = () => {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [dotCount, setDotCount] = useState(propertiesData.length)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [galleryIndex, setGalleryIndex] = useState(0)

  const openGallery = (property) => {
    setSelectedProperty(property)
    setGalleryIndex(0)
  }
  const closeGallery = () => setSelectedProperty(null)
  const nextImage = () => {
    setGalleryIndex((i) => (i + 1) % selectedProperty.gallery.length)
  }
  const prevImage = () => {
    setGalleryIndex((i) => (i === 0 ? selectedProperty.gallery.length - 1 : i - 1))
  }
  
  const scrollByCards = (direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.firstElementChild
    if (!card) return
    const step = card.getBoundingClientRect().width + GAP_PX
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const nextProject = () => {
    const track = trackRef.current
    if (!track) return
    
    // Check if we are at the end (allowing 5px for browser fractional rounding)
    const isAtEnd = Math.abs(track.scrollWidth - track.clientWidth - track.scrollLeft) < 5
    if (isAtEnd) {
      track.scrollTo({ left: 0, behavior: 'smooth' })
    } else {
      scrollByCards(1)
    }
  }

  const prevProject = () => {
    const track = trackRef.current
    if (!track) return

    // Check if we are at the absolute beginning
    if (track.scrollLeft <= 5) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' })
    } else {
      scrollByCards(-1)
    }
  }

  const scrollToIndex = (index) => {
    const track = trackRef.current
    if (!track) return
    const card = track.children[index]
    if (!card) return
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' })
  }

  // Keep the dot indicator in sync as the user scrolls or swipes.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    // Helper to calculate how many scroll steps actually exist
    const calculateMaxIndex = () => {
      const card = track.firstElementChild
      if (!card) return 0
      const step = card.getBoundingClientRect().width + GAP_PX
      const maxScroll = track.scrollWidth - track.clientWidth
      return Math.max(0, Math.round(maxScroll / step))
    }

    // Updates the total number of dots
    const updateLayout = () => {
      setDotCount(calculateMaxIndex() + 1)
    }

    // Handles the active dot state
    const handleScroll = () => {
      const card = track.firstElementChild
      if (!card) return
      
      const step = card.getBoundingClientRect().width + GAP_PX
      const isAtEnd = Math.abs(track.scrollWidth - track.clientWidth - track.scrollLeft) < 5
      
      if (isAtEnd) {
        // If at the end, highlight the very last dot
        setActiveIndex(calculateMaxIndex())
      } else {
        const index = Math.round(track.scrollLeft / step)
        setActiveIndex(Math.max(0, index))
      }
    }

    // Run initial calculations
    updateLayout()
    handleScroll()

    // Add listeners for both resizing and scrolling
    window.addEventListener('resize', updateLayout)
    track.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => {
      window.removeEventListener('resize', updateLayout)
      track.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div
      className="container mx-auto w-full overflow-hidden px-6 py-4 pt-20 my-20 md:px-20 lg:px-32"
      id="Properties"
    >
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <h1 className="font-serif text-3xl font-medium text-[#1B1E1A] sm:text-4xl">
            Properties
          </h1>
          <p className="mt-2 max-w-md text-[#5B5B54]">
            A list our rentals, click on a house to view more photos.
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button
            onClick={prevProject}
            className="flex h-11 w-11 items-center cursor-pointer justify-center rounded-full border border-[#D9D6CC] text-[#1B1E1A] transition-colors hover:border-[#4B5D46] hover:text-[#4B5D46]"
            aria-label="Previous property"
          >
            <LuChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={nextProject}
            className="flex h-11 w-11 items-center cursor-pointer justify-center rounded-full border border-[#D9D6CC] text-[#1B1E1A] transition-colors hover:border-[#4B5D46] hover:text-[#4B5D46]"
            aria-label="Next property"
          >
            <LuChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <style>{`.property-track::-webkit-scrollbar { display: none; }`}</style>
      <div
        ref={trackRef}
        className="property-track flex gap-6 overflow-x-auto scroll-smooth pb-2"
        style={{
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none', // Firefox
          msOverflowStyle: 'none', // old Edge
        }}
      >
        {propertiesData.map((property, index) => (
          <div
            key={index}
            className="group flex-shrink-0 basis-full sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)]"
            style={{ scrollSnapAlign: 'start' }}
          >
            <div className="overflow-hidden cursor-pointer rounded-2xl border border-[#D9D6CC] bg-white transition-shadow duration-300 hover:shadow-lg"
              onClick={() => openGallery(property)}
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EDEEEA]">
                <img
                  src={property.image}
                  alt={property.address}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    property.focalPoint ? '' : 'object-center'
                  }`}
                  style={property.focalPoint ? { objectPosition: property.focalPoint } : undefined}
                />
              </div>

              <div className="p-5">
                <h2 className="font-serif text-lg text-[#1B1E1A]">
                  {property.address}
                </h2>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EDEEEA] pt-4">
                  <Stat icon={<LuBedSingle className="h-4 w-4" />} value={property.bedrooms} label="bd" />
                  <Stat icon={<LuBath className="h-4 w-4" />} value={property.bathrooms} label="ba" />
                  <Stat icon={<LuCircleUser className="h-4 w-4" />} value={property.people} label="max" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile controls */}
      <div className="mt-8 flex items-center justify-center gap-4 sm:hidden">
        <button
          onClick={prevProject}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9D6CC] text-[#1B1E1A]"
          aria-label="Previous property"
        >
          <LuChevronLeft className="h-4 w-4" />
        </button>
        <button
          onClick={nextProject}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9D6CC] text-[#1B1E1A]"
          aria-label="Next property"
        >
          <LuChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {Array.from({ length: dotCount }).map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to property ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === activeIndex ? 'w-6 bg-[#4B5D46]' : 'w-1.5 bg-[#D9D6CC]'
            }`}
          />
        ))}
      </div>

    {selectedProperty && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        onClick={closeGallery}
      >
        <div
          className="relative w-full max-w-2xl rounded-2xl bg-white p-4"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={closeGallery}
            className="cursor-pointer absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1B1E1A] shadow"
          >
            <LuX className="h-4 w-4" />
          </button>
          
          <h3 className="mb-4 font-serif text-lg text-[#1b1E1A]">
            {selectedProperty.address}
          </h3>

          {selectedProperty.gallery && selectedProperty.gallery.length > 0 ? (
            <div className="relative">
              <img
                src={selectedProperty.gallery[galleryIndex]}
                alt={`${selectedProperty.address} photo ${galleryIndex + 1}`}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              {selectedProperty.gallery.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1B1E1A] shadow"
                    aria-label="Previous photo"
                  >
                    <LuChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1B1E1A] shadow"
                    aria-label="Next photo"
                  >
                    <LuChevronRight className="h-4 w-4" />
                  </button>
                  <p className="mt-3 text-center text-sm text-[#5B5B54]">
                    {galleryIndex + 1} / {selectedProperty.gallery.length}
                  </p>
                </>
              )}
            </div>
          ) : (
            <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl bg-[#EDEEEA] text-center text-[#5B5B54]">
              <p>No interior photos available yet.</p>
              <p className="text-sm">Check back soon.</p>
            </div>
          )}
          </div>
        </div>
      )}

    </div>
  )
}

export default Properties
