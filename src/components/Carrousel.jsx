
import { useState, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './Carrousel.css'

function Carrousel({ images, nom }) {

  const [index, setIndex] = useState(0)
  const galerie = useRef(null)

  function afficherPhoto(position) {
    const suivant =
      (position + images.length) % images.length

    galerie.current.scrollTo({
      left: suivant * galerie.current.clientWidth,
      behavior: 'smooth'
    })
  }

  function actualiserIndex() {
    const position = Math.round(
      galerie.current.scrollLeft /
      galerie.current.clientWidth
    )

    setIndex(position)
  }

  return (
    <div className="carrousel">

      <div
        className="carrousel-images"
        ref={galerie}
        onScroll={actualiserIndex}
      >
        {images.map((image, i) => (
          <img
            key={i}
            src={image}
            alt={`${nom} - Photo ${i + 1}`}
            draggable={false}
            loading="lazy"
          />
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            className="carrousel-fleche gauche"
            onClick={() => afficherPhoto(index - 1)}
            aria-label="Photo précédente"
          >
            <ChevronLeft size={21} />
          </button>

          <button
            type="button"
            className="carrousel-fleche droite"
            onClick={() => afficherPhoto(index + 1)}
            aria-label="Photo suivante"
          >
            <ChevronRight size={21} />
          </button>

          <div className="carrousel-points">

            {images.map((_, i) => (
              <button
                type="button"
                key={i}
                className={
                  i === index ? 'point actif' : 'point'
                }
                onClick={() => afficherPhoto(i)}
                aria-label={`Afficher la photo ${i + 1}`}
                aria-current={i === index}
              />
            ))}

          </div>
        </>
      )}

    </div>
  )
}

export default Carrousel
