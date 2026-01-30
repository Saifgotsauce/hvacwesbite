import { useEffect, useRef, useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';

export default function AIDemoSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToDemo = () => {
    const element = document.querySelector('#demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-32 bg-gradient-to-b from-gray-50/50 to-white"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 transition-all duration-700 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            This Is What It
            <br />
            <span className="text-brand-red">Sounds Like</span>
          </h2>
          <p
            className={`text-lg text-gray-600 transition-all duration-600 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            The AI is trained on real HVAC scenarios so it sounds natural,
            professional, and helpful — not robotic. It knows how to handle
            emergency "no heat" calls, tune-ups, maintenance plans, and new
            system installs.
          </p>
        </div>

        {/* Audio Visualizer */}
        <div
          className={`flex justify-center gap-1 mb-12 h-16 items-end transition-all duration-700 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="w-2 bg-gradient-to-t from-brand-red to-red-400 rounded-full animate-pulse"
              style={{
                height: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: `${0.5 + Math.random() * 0.5}s`,
              }}
            />
          ))}
        </div>

        {/* CTA Button */}
        <div
          className={`flex justify-center mb-12 transition-all duration-500 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <button
            onClick={scrollToDemo}
            className="group bg-black text-white px-8 py-4 text-lg font-semibold hover:bg-gray-900 transition-all duration-300 hover:scale-105 flex items-center gap-3"
          >
            <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Talk to Our AI
          </button>
        </div>

        {/* Phone Mockup */}
        <div
          className={`flex justify-center transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-16'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
          <div className="relative animate-float">
            {/* Phone shadow */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-8 bg-black/10 blur-xl rounded-full" />
            
            {/* Phone frame */}
            <div className="relative w-[280px] sm:w-[320px] h-[560px] sm:h-[640px] bg-black rounded-[3rem] p-3 shadow-2xl">
              {/* Screen */}
              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                {/* Status bar */}
                <div className="absolute top-0 left-0 right-0 h-8 bg-black/5 flex items-center justify-center">
                  <div className="w-20 h-5 bg-black rounded-full" />
                </div>
                
                {/* Chat Interface */}
                <div className="pt-12 px-4 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                    <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-sm">MVMNT. AI</div>
                      <div className="flex items-center gap-1 text-xs text-green-500">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        Online
                      </div>
                    </div>
                  </div>
                  
                  {/* Chat Messages */}
                  <div className="flex-1 py-4 space-y-4">
                    {/* Customer message */}
                    <div className="flex justify-end">
                      <div className="bg-gray-100 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                        <p className="text-sm text-gray-800">
                          Hi, my furnace isn't working. It's freezing in here!
                        </p>
                      </div>
                    </div>
                    
                    {/* AI message */}
                    <div className="flex justify-start">
                      <div className="bg-brand-red/10 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                        <p className="text-sm text-gray-800">
                          I understand how urgent this is! I'm scheduling you for
                          our earliest available slot today. Can you confirm your
                          address for me?
                        </p>
                      </div>
                    </div>
                    
                    {/* Typing indicator */}
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Powered By */}
        <div
          className={`flex justify-center items-center gap-2 mt-12 transition-all duration-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '1000ms' }}
        >
          <span className="text-sm text-gray-500">Powered by</span>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                fill="currentColor"
              />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
            </svg>
            <span className="font-semibold text-sm">ElevenLabs</span>
          </div>
          <a
            href="https://elevenlabs.io/conversational-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-brand-red hover:underline flex items-center gap-1"
          >
            Agents
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
