import React, { useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Lenis Smooth Scroll Implementation
class Lenis {
  constructor() {
    this.animatedScroll = 0;
    this.targetScroll = 0;
    this.actualScroll = 0;
    this.velocity = 0;
    this.direction = 0;
    this.isScrolling = false;
    this.time = 0;
    
    this.options = {
      lerp: 0.1,
      smoothWheel: true,
      touchMultiplier: 2,
      wheelMultiplier: 1
    };
    
    this.setupScrollListener();
  }
  
  setupScrollListener() {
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
      this.velocity = this.animatedScroll - this.actualScroll;
      this.direction = Math.sign(this.velocity);
    }
  }
}

const HorizontalScrollSection = () => {
  const lenisRef = useRef(null);

  useEffect(() => {
    lenisRef.current = new Lenis();
    
    const raf = (time) => {
      lenisRef.current.raf(time);
      requestAnimationFrame(raf);
    };
    
    requestAnimationFrame(raf);
  }, []);

  return (
    <main className="main">
      <Section1 />
      <Section2 />
      <Section3 />
    </main>
  );
};

const Section1 = () => {
  return (
    <div className="container1">
      <div className="images">
        <div className="imageContainer">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80" 
            alt="Mountain landscape"
          />
        </div>
        <div className="imageContainer">
          <img 
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80" 
            alt="Nature scene"
          />
        </div>
      </div>
      <div className="body">
        <div className="header">
          <h1>Horizontal Section</h1>
          <h2>With GSAP and React</h2>
        </div>
        <p>Smooth scrolling experience</p>
      </div>
    </div>
  );
};

const Section2 = () => {
  const containerRef = useRef(null);
  const contextRef = useRef(null);

  const setHorizontalSection = () => {
    if (!containerRef.current) return;
    
    contextRef.current = gsap.context(() => {
      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=2500px",
          scrub: true,
          pin: true,
          pinSpacing: true,
          ease: "none"
        },
        x: `-${containerRef.current.scrollWidth - window.innerWidth}px`
      });
    });
  };

  useLayoutEffect(() => {
    setHorizontalSection();

    const handleResize = () => {
      if (contextRef.current) {
        contextRef.current.revert();
      }
      setHorizontalSection();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (contextRef.current) {
        contextRef.current.revert();
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="container2">
      <div className="intro">
        <div className="header">
          <h2>Lorem ipsum</h2>
          <p>Sed neque purus, imperdiet eu purus sit amet, hendrerit semper quam. Praesent elementum, nisl sit amet tincidunt tincidunt, ex tortor cursus lorem, non tempus purus libero et metus.</p>
        </div>
        <div className="imageContainer">
          <img 
            src="https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=1200&q=80" 
            alt="Scenic view"
          />
        </div>
      </div>
      
      <div className="double">
        <div className="imageContainer">
          <img 
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80" 
            alt="Portrait 1"
          />
        </div>
        <div className="imageContainer">
          <img 
            src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80" 
            alt="Portrait 2"
          />
        </div>
      </div>
      
      <div className="description">
        <p>Aliquam metus lacus, efficitur sit amet ligula a, vehicula eleifend dolor. Pellentesque vulputate consectetur lectus, sit amet pellentesque leo congue ut. Vivamus turpis est, mollis et elit eget, venenatis dictum nisl. Suspendisse sit amet erat vel ipsum elementum mattis. In vel sagittis velit.</p>
      </div>
      
      <div className="end">
        <div className="imageContainer">
          <img 
            src="https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=1200&q=80" 
            alt="Landscape"
          />
        </div>
        <div className="imageContainer">
          <img 
            src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80" 
            alt="Nature"
          />
        </div>
      </div>
    </div>
  );
};

const Section3 = () => {
  return (
    <div className="container3">
      <div className="imageContainer">
        <img 
          src="https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80" 
          alt="Final image"
        />
      </div>
      <div className="body">
        <h2>Lorem Ipsum</h2>
        <p>Aliquam metus lacus, efficitur sit amet ligula a, vehicula eleifend dolor. Pellentesque vulputate consectetur lectus, sit amet pellentesque leo congue ut. Vivamus turpis est, mollis et elit eget, venenatis dictum nisl. Suspendisse sit amet erat vel ipsum elementum mattis. In vel sagittis velit.</p>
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

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: #0a0a0a;
          color: #ffffff;
        }

        .main {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 150px;
          margin-bottom: 50px;
          overflow-x: hidden;
          width: 100%;
        }

        /* Section 1 */
        .container1 {
          width: 100%;
          padding: 0 20px;
        }

        .container1 .images {
          display: flex;
          gap: 20px;
        }

        .container1 .images .imageContainer {
          position: relative;
          height: 800px;
          overflow: hidden;
        }

        .container1 .images .imageContainer img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .container1 .images .imageContainer:first-of-type {
          width: 30%;
          min-width: 600px;
        }

        .container1 .images .imageContainer:nth-of-type(2) {
          width: 70%;
        }

        .container1 .body .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-top: 20px;
        }

        .container1 .body .header h1 {
          font-size: 64px;
          line-height: 64px;
          font-weight: 700;
          margin: 0;
        }

        .container1 .body .header h2 {
          font-size: 40px;
          line-height: 40px;
          font-weight: 700;
          margin: 0;
        }

        .container1 .body p {
          font-size: 16px;
          margin-top: 10px;
        }

        /* Section 2 - Horizontal Scroll */
        .container2 {
          height: 80vh;
          display: flex;
          gap: 100px;
          padding-top: 10vh;
          padding-left: 20px;
        }

        .container2 .intro {
          width: 80vw;
          height: 100%;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .container2 .intro .header {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          white-space: normal;
          margin-bottom: 20px;
        }

        .container2 .intro .header h2 {
          font-size: 40px;
          font-weight: 700;
          margin: 0;
          width: 100%;
        }

        .container2 .intro .header p {
          font-size: 16px;
          line-height: 1.6;
        }

        .container2 .intro .imageContainer {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .container2 .intro .imageContainer img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .container2 .double {
          display: flex;
          flex-flow: nowrap;
          gap: 20px;
          height: 100%;
          width: 120vw;
          flex-shrink: 0;
        }

        .container2 .double .imageContainer {
          position: relative;
          width: 50%;
          height: 100%;
          overflow: hidden;
        }

        .container2 .double .imageContainer img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .container2 .description {
          height: 100%;
          width: 30vw;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .container2 .description p {
          font-size: 16px;
          line-height: 1.6;
        }

        .container2 .end {
          display: flex;
          flex-direction: row;
          gap: 50px;
          width: 60vw;
          flex-shrink: 0;
          padding-right: 50px;
        }

        .container2 .end .imageContainer {
          position: relative;
          width: 50%;
          height: 100%;
          overflow: hidden;
        }

        .container2 .end .imageContainer img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .container2 .end .imageContainer:first-of-type {
          height: 40%;
          align-self: flex-start;
        }

        /* Section 3 */
        .container3 {
          width: 100%;
          display: flex;
          align-items: center;
          padding: 0 20px;
          gap: 50px;
        }

        .container3 .imageContainer {
          position: relative;
          width: 30%;
          height: 70vh;
          max-height: 1200px;
          overflow: hidden;
        }

        .container3 .imageContainer img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .container3 .body {
          width: 40%;
          max-width: 600px;
        }

        .container3 .body h2 {
          font-size: 40px;
          font-weight: 700;
          margin: 0 0 20px 0;
        }

        .container3 .body p {
          font-size: 16px;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .container1 .images {
            flex-direction: column;
          }

          .container1 .images .imageContainer:first-of-type {
            width: 100%;
            min-width: auto;
          }

          .container1 .images .imageContainer:nth-of-type(2) {
            width: 100%;
          }

          .container1 .body .header {
            flex-direction: column;
            align-items: flex-start;
          }

          .container1 .body .header h1 {
            font-size: 40px;
            line-height: 40px;
          }

          .container1 .body .header h2 {
            font-size: 24px;
            line-height: 24px;
          }

          .container2 .intro .header {
            flex-direction: column;
          }

          .container2 .intro .header h2 {
            font-size: 28px;
          }

          .container3 {
            flex-direction: column;
          }

          .container3 .imageContainer,
          .container3 .body {
            width: 100%;
          }
        }
      `}</style>
      <HorizontalScrollSection />
    </>
  );
}