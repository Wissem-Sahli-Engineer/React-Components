import React, { useEffect, useRef, useState } from 'react';

// useInView hook - exact translation from original code
const useInView = ({ threshold = 0.5, triggerOnce = false } = {}) => {
  const [inView, setInView] = useState(false);
  const [entry, setEntry] = useState(undefined);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        setEntry(entry);
        
        if (entry.isIntersecting && triggerOnce) {
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [threshold, triggerOnce]);

  return { ref, inView, entry };
};

// Picture component - exact translation from original code
function Picture({ src, src10 }) {
  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const highResImageRef = useRef(null);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    const { width, height } = imgRef.current.getBoundingClientRect();
    setDimensions({ width, height });

    const img = new Image();
    img.onload = () => {
      highResImageRef.current = img;
      setLoaded(true);
    };
    img.style.objectFit = 'cover';
    img.src = src;
  }, [src]);

  useEffect(() => {
    if (inView && loaded) {
      animate(highResImageRef.current);
    }
  }, [inView, loaded]);

  const drawImage = (img) => {
    const ctx = canvasRef.current.getContext('2d');
    ctx.drawImage(img, 0, 0, dimensions.width, dimensions.height);
  };

  const animate = (img, pixelSize = 64) => {
    const ctx = canvasRef.current.getContext('2d');
    const width = dimensions.width;
    const height = dimensions.height;

    drawImage(img);

    if (pixelSize < 5) {
      return;
    }

    const imageData = ctx.getImageData(0, 0, width, height).data;

    for (let y = 0; y < height; y += pixelSize) {
      for (let x = 0; x < width; x += pixelSize) {
        const index = (x + y * width) * 4;
        ctx.fillStyle = `rgba(${imageData[index]},${imageData[index + 1]},${imageData[index + 2]},${imageData[index + 3]})`;
        ctx.fillRect(x, y, pixelSize, pixelSize);
      }
    }

    setTimeout(() => {
      animate(img, pixelSize / 2);
    }, 150);
  };

  return (
    <div ref={ref} className="picture">
      <img ref={imgRef} src={src10} alt="Low quality preview" />
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
      />
    </div>
  );
}

// Home component - exact translation from original code
export default function Home() {
  const images = [
    {
      high: './src/sushi-hero.png',
      low: './src/sushi-hero.png'
    },
    {
      high: './src/sushi-hero.png',
      low: './src/sushi-hero.png'
    },
    {
      high: './src/sushi-hero.png',
      low: './src/sushi-hero.png'
    },
    {
      high: './src/sushi-hero.png',
      low: './src/sushi-hero.png'
    },
    {
      high: './src/sushi-hero.png',
      low: './src/sushi-hero.png'
    }
  ];

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: #0a0a0a;
          color: #ffffff;
        }

        .main {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .picture {
          position: relative;
        }

        .picture img {
          width: 1000px;
          image-rendering: pixelated;
        }

        .picture canvas {
          position: absolute;
          left: 0;
          top: 0;
          z-index: 1;
        }

        @media (max-width: 1020px) {
          .picture img {
            width: 100%;
          }
        }
      `}</style>
      <main className="main">
        {images.map((img, index) => (
          <Picture
            key={index}
            src={img.high}
            src10={img.low}
          />
        ))}
      </main>
    </>
  );
}