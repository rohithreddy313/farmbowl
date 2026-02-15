import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Note: We are NOT importing images at the top anymore. 
// We will reference them directly from the /public folder in the JSX img src tags.
// This is often cleaner for static assets in Vite.

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef(null);
  // Refs for animated elements
  const bowlBackRef = useRef(null);
  const bowlFrontRef = useRef(null);
  const lettuceRef = useRef(null);
  const tomatoRef = useRef(null);
  const capsicumRef = useRef(null);
  const finalTextRef = useRef(null);
  const bgTextRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%", // Increased scroll distance for a deeper feel
        scrub: 1.5,    // Slightly smoother, slower scrub rate
        pin: true,
      },
    });

    // --- SETUP ---
    // 1. Initial State: Ingredients hidden above screen, rotated slightly for natural fall
    tl.set([lettuceRef.current, tomatoRef.current, capsicumRef.current], { 
        y: -600, 
        opacity: 0, 
        scale: 0.8, // Start slightly smaller
        rotation: -45 
    });
    tl.set(finalTextRef.current, { opacity: 0, y: 50 });


    // --- ANIMATION SEQUENCE ---

    // 2. Background text fades out slightly as action starts
    tl.to(bgTextRef.current, { opacity: 0.05, scale: 1.1, duration: 4 }, 0);

    // 3. Lettuce Falls
    tl.to(lettuceRef.current, {
      y: 80, // Adjust this value based on your exact image sizes so it lands in the bowl
      rotation: 15, // Gentle final rotation angle
      opacity: 1,
      scale: 1,
      duration: 3,
      ease: "power3.out", // "out" ease feels like it's settling into place
    }, 0.5); // Start slightly after scroll begins

    // 4. Tomato Falls (overlapping)
    tl.to(tomatoRef.current, {
      y: 110,
      rotation: -20,
      opacity: 1,
      scale: 1,
      duration: 3,
      ease: "power3.out",
    }, "-=2.0"); // Significant overlap for smooth flow

    // 5. Capsicum Falls (overlapping)
    tl.to(capsicumRef.current, {
      y: 95,
      rotation: 45,
      opacity: 1,
      scale: 1,
      duration: 3,
      ease: "power3.out",
    }, "-=2.2");

    // 6. The Final Reveal
    // Once ingredients are in, fade in the main headline below
    tl.to(finalTextRef.current, {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power2.out"
    }, "-=0.5");


  }, { scope: containerRef });

  return (
    // AESTHETIC UPGRADE: Used a subtle radial gradient background instead of flat gray
    <div ref={containerRef} className="h-screen w-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-50 to-gray-200 relative overflow-hidden flex flex-col justify-center items-center">
      
      {/* Background Text - Made larger and more subtle */}
      <h1 ref={bgTextRef} className="absolute top-1/2 -translate-y-1/2 text-[12rem] font-black text-gray-900/10 tracking-tighter select-none pointer-events-none whitespace-nowrap">
        FARM BOWL
      </h1>

      {/* The "Stage" for the bowl */}
      <div className="relative w-[500px] h-[500px] flex justify-center items-center mt-20">
          
          {/* Layer 1: Bowl Back - Added a soft shadow to ground it */}
          {/* UPDATE SRC PATH */}
          <img ref={bowlBackRef} src="/images/bowl-back.png" alt="bowl back" className="w-80 absolute z-10 drop-shadow-2xl" />

          {/* Layer 2: Ingredients (Middle Layer) */}
          {/* UPDATE SRC PATHS */}
          <img ref={lettuceRef} src="/images/lettuce-leaf.png" alt="lettuce" className="w-40 absolute z-20 origin-center" />
          <img ref={tomatoRef} src="/images/tomato-slice.png" alt="tomato" className="w-28 absolute z-20 origin-center" />
          <img ref={capsicumRef} src="/images/capsicum.png" alt="capsicum" className="w-24 absolute z-20 origin-center" />
          
          {/* Layer 3: Bowl Front Lip (Top Layer) */}
          {/* Crucial: This masks the bottom of the ingredients */}
          {/* UPDATE SRC PATH */}
          <img ref={bowlFrontRef} src="/images/bowl-front-lip.png" alt="bowl front" className="w-80 absolute z-30" />
      </div>

      {/* Final Text Headline - Appears at the end */}
      <div ref={finalTextRef} className="text-center relative z-40 mt-8">
          <h2 className="text-4xl font-bold text-gray-800 tracking-tight">Freshness, Elevated.</h2>
          <p className="text-gray-600 mt-2 text-lg font-medium">Straight from UrbanKisan vertical farms.</p>
          <button className="mt-6 px-8 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl">
              View Menu
          </button>
      </div>
      
    </div>
  );
}