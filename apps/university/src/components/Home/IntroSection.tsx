import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../ReusableComponents';
import {
  claimPersistentHero,
  releasePersistentHero,
} from '../../lib/persistentHero';

const HERO_HEIGHT_CLASSES = 'h-[500px] sm:h-[600px] md:h-[700px] xl:h-[90vh]';

export const IntroSection = () => {
  const navigate = useNavigate();
  const [usingPersistent] = useState(claimPersistentHero);

  useEffect(() => {
    if (!usingPersistent) return;
    return () => releasePersistentHero();
  }, [usingPersistent]);

  if (usingPersistent) {
    return <div className={HERO_HEIGHT_CLASSES} />;
  }

  return (
    <section className={`relative ${HERO_HEIGHT_CLASSES} overflow-hidden`}>
      {/* Background Image: Keep its existing animation */}
      <img
        src="/team/landingImage1-1080.webp"
        alt="A person working on a laptop in front of The SRK University emblem"
        className="absolute inset-0 w-full h-full object-cover animate-zoom-in"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Stationary Text Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-start justify-center h-full text-left">
        <p className="text-white text-sm font-semibold mb-2 tracking-widest">
          Welcome to The SRK University
        </p>

        <h1 className="text-white text-3xl sm:text-3xl md:text-3xl lg:text-3xl font-bold mb-4">
          PRACTICAL LEARNING FOR FUTURE SUCCESS
        </h1>

        <p className="text-gray-300 text-base md:text-lg mb-8 max-w-lg">
          Free step-by-step guides and recorded online courses in design,
          video editing, digital marketing and communication skills, taught
          by named instructors.
        </p>

        <div className="flex flex-wrap gap-3">
          <PrimaryButton
            label="Read Free Guides"
            radius="none"
            className="bg-yellow-600 hover:bg-yellow-700 text-white w-48 py-3 text-lg"
            onclick={() => navigate("/articles")}
          />
          <a
            href="#courses"
            className="inline-flex w-48 items-center justify-center border border-white/60 py-3 text-lg text-white hover:bg-white/10"
          >
            Browse Courses
          </a>
        </div>
      </div>
    </section>
  );
};
