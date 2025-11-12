import React, { useEffect, useRef, useState } from 'react';

const useDimension = () => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  
  const updateDimension = () => {
    const { innerHeight, innerWidth } = window;
    setDimensions({ width: innerWidth, height: innerHeight });
  };
  
  useEffect(() => {
    updateDimension();
    window.addEventListener('resize', updateDimension);
    return () => window.removeEventListener('resize', updateDimension);
  }, []);
  
  return dimensions;
};

const MaskSections = () => {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = containerRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;
      
      // Calculate progress based on scroll position
      const scrollDistance = containerHeight - viewportHeight;
      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / scrollDistance));
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="container">
      <div className="sticky">
        <Section 
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          progress={scrollProgress}
          range={[0, 0.33]}
        />
        <Section 
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80"
          progress={scrollProgress}
          range={[0.33, 0.66]}
        />
        <Section 
          src="https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=1920&q=80"
          progress={scrollProgress}
          range={[0.66, 1]}
        />
      </div>
    </div>
  );
};

const Section = ({ src, progress, range }) => {
  const { width, height } = useDimension();
  
  // Map progress from range to [0, 1]
  const normalizedProgress = (progress - range[0]) / (range[1] - range[0]);
  const clampedProgress = Math.max(0, Math.min(1, normalizedProgress));
  
  // Calculate mask size - starts at 0 and grows
  const maxSize = width + height;
  const maskSize = clampedProgress * maxSize * 1.25;

  return (
    <div className="section">
      <div 
        className="imageContainer"
        style={{ 
          WebkitMaskSize: `${maskSize}px`,
          maskSize: `${maskSize}px`
        }}
      >
        <img 
          src={src}
          alt="Masked image"
        />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body {
          width: 100%;
          height: 100%;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: #0a0a0a;
          color: #ffffff;
        }

        .spacer {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .spacer p {
          font-size: 48px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .main {
          width: 100%;
        }

        .container {
          position: relative;
          height: 600vh;
        }

        .sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
        }

        .section {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
        }

        .imageContainer {
          -webkit-mask-image: url(https://blog.olivierlarose.com/_next/static/media/star.c9387850.svg);
          mask-image: url(https://blog.olivierlarose.com/_next/static/media/star.c9387850.svg);
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          -webkit-mask-position: center center;
          mask-position: center center;
          -webkit-mask-size: 0px;
          mask-size: 0px;
          position: relative;
          width: 100%;
          height: 100%;
          background: #1a1a1a;
        }

        .imageContainer img {
          position: absolute;
          height: 100%;
          width: 100%;
          left: 0;
          top: 0;
          right: 0;
          bottom: 0;
          object-fit: cover;
        }

        @media (max-width: 768px) {
          .spacer p {
            font-size: 32px;
          }
        }
      `}</style>
      <main className="main">
        <div className="spacer">
          <p>SCROLL DOWN</p>
        </div>
        <MaskSections />
        <div className="spacer">
          <p>END</p>
        </div>
      </main>
    </>
  );
}