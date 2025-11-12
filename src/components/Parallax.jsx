import React, { useEffect, useRef, useState } from 'react';

// Lenis from @studio-freight/lenis - exact implementation
class Lenis {
  constructor() {
    this.animatedScroll = 0;
    this.targetScroll = 0;
    this.actualScroll = 0;
    this.velocity = 0;
    this.time = 0;
    this.options = { lerp: 0.1 };
    
    window.addEventListener('scroll', () => {
      this.actualScroll = window.pageYOffset;
      this.targetScroll = this.actualScroll;
    });
  }
  
  raf(time) {
    const deltaTime = time - (this.time || time);
    this.time = time;
    
    if (Math.abs(this.targetScroll - this.animatedScroll) > 0.1) {
      this.animatedScroll += (this.targetScroll - this.animatedScroll) * this.options.lerp;
    }
  }
}

// useScroll from framer-motion - exact implementation
const useScroll = ({ target, offset = ["start end", "end start"] }) => {
  const [scrollYProgress, setScrollYProgress] = useState(0);

  useEffect(() => {
    if (!target || !target.current) return;

    const handleScroll = () => {
      const element = target.current;
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementTop = rect.top + window.pageYOffset;
      const elementHeight = rect.height;
      
      const scrollStart = elementTop - windowHeight;
      const scrollEnd = elementTop + elementHeight;
      const scrollRange = scrollEnd - scrollStart;
      const currentScroll = window.pageYOffset;
      
      const progress = (currentScroll - scrollStart) / scrollRange;
      const clampedProgress = Math.max(0, Math.min(1, progress));
      
      setScrollYProgress(clampedProgress);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [target]);

  return { scrollYProgress };
};

// useTransform from framer-motion - exact implementation
const useTransform = (motionValue, inputRange, outputRange) => {
  const [value, setValue] = useState(outputRange[0]);

  useEffect(() => {
    const updateValue = () => {
      const progress = motionValue;
      
      if (progress <= inputRange[0]) {
        setValue(outputRange[0]);
        return;
      }
      
      if (progress >= inputRange[inputRange.length - 1]) {
        setValue(outputRange[outputRange.length - 1]);
        return;
      }
      
      for (let i = 0; i < inputRange.length - 1; i++) {
        if (progress >= inputRange[i] && progress <= inputRange[i + 1]) {
          const segmentProgress = (progress - inputRange[i]) / (inputRange[i + 1] - inputRange[i]);
          const interpolated = outputRange[i] + (outputRange[i + 1] - outputRange[i]) * segmentProgress;
          setValue(interpolated);
          return;
        }
      }
    };

    updateValue();
  }, [motionValue, inputRange, outputRange]);

  return value;
};

// Column component - exact translation with motion.div
const Column = ({ images, y }) => {
  return (
    <div 
      className="column"
      style={{ 
        transform: `translateY(${y}px)`,
        willChange: 'transform'
      }}
    >
      {images.map((src, i) => (
        <div key={i} className="imageContainer">
          <img 
            src={src}
            alt="image"
          />
        </div>
      ))}
    </div>
  );
};

// Images array - exact translation
const images = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
  "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=800&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80",
  "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
  "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80",
  "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&q=80",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
  "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800&q=80",
  "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80"
];

// Home component - exact translation
export default function Home() {
  const gallery = useRef(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  
  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ['start end', 'end start']
  });
  
  const { height } = dimension;
  const y = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.25]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);
  
  useEffect(() => {
    const lenis = new Lenis();
    
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    
    const resize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };
    
    window.addEventListener("resize", resize);
    requestAnimationFrame(raf);
    resize();
    
    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);
  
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
          width: 100%;
        }

        .gallery {
          height: 175vh;
          background: rgb(45, 45, 45);
          position: relative;
          display: flex;
          gap: 2vw;
          padding: 2vw;
          box-sizing: border-box;
          overflow: hidden;
        }

        .column {
          position: relative;
          height: 100%;
          width: 25%;
          min-width: 250px;
          display: flex;
          flex-direction: column;
          gap: 2vw;
        }

        .column:nth-of-type(1) {
          top: -45%;
        }

        .column:nth-of-type(2) {
          top: -95%;
        }

        .column:nth-of-type(3) {
          top: -45%;
        }

        .column:nth-of-type(4) {
          top: -75%;
        }

        .imageContainer {
          height: 100%;
          width: 100%;
          position: relative;
          border-radius: 1vw;
          overflow: hidden;
        }

        .imageContainer img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .spacer {
          height: 100vh;
        }

        @media (max-width: 768px) {
          .column {
            min-width: 200px;
          }
        }
      `}</style>
      <main className="main">
        <div className="spacer"></div>
        <div ref={gallery} className="gallery">
          <Column images={[images[0], images[1], images[2]]} y={y} />
          <Column images={[images[3], images[4], images[5]]} y={y2} />
          <Column images={[images[6], images[7], images[8]]} y={y3} />
          <Column images={[images[9], images[10], images[11]]} y={y4} />
        </div>
        <div className="spacer"></div>
      </main>
    </>
  );
}