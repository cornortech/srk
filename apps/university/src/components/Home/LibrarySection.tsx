const libraryImages = [
  {
    src: '/gallery/Screenshot 2026-11-27 at 13.39.33.png',
    alt: 'Students participating in an online SRK University session',
    label: 'Live learning',
  },
  {
    src: '/gallery/Screenshot 2026-11-27 at 13.40.54.png',
    alt: 'Learning resources and course modules',
    label: 'Course library',
  },
  {
    src: '/gallery/Screenshot 2026-11-27 at 13.41.49.png',
    alt: 'Interactive affiliate marketing lesson',
    label: 'Interactive classes',
  },
  {
    src: '/gallery/Screenshot 2026-11-27 at 13.42.06.png',
    alt: 'SRK University learning session',
    label: 'Community learning',
  },
  {
    src: '/gallery/Screenshot 2026-11-27 at 13.43.32.png',
    alt: 'Structured digital learning module',
    label: 'Structured modules',
  },
  {
    src: '/gallery/Screenshot 2026-11-27 at 13.44.54.png',
    alt: 'Personal branding lesson at SRK University',
    label: 'Practical skills',
  },
  {
    src: '/gallery/Screenshot 2026-11-27 at 13.45.28.png',
    alt: 'Online student learning session',
    label: 'Learn together',
  },
  {
    src: '/gallery/Screenshot 2026-11-28 at 18.39.51.png',
    alt: 'Diagram showing the relationship between merchants, affiliates, and customers',
    label: 'Affiliate marketing',
  },
  {
    src: '/gallery/Screenshot 2026-11-28 at 18.40.08.png',
    alt: 'Visual explanation of the affiliate marketing relationship',
    label: 'Affiliate learning',
  },
  {
    src: '/gallery/Screenshot 2026-11-28 at 18.40.50.png',
    alt: 'YouTube and Facebook platforms for creating promotional content',
    label: 'Social platforms',
  },
];

export function LibrarySection() {
  return (
    <section className="overflow-hidden bg-bgPrimary px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-center text-center sm:mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-primary">
            Inside SRK University
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Our Learning Library
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Explore moments from live sessions, focused lessons, and the
            supportive learning community built around practical education.
          </p>
        </div>

        <div className="grid auto-rows-[180px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[220px] lg:grid-cols-12">
          {libraryImages.map((image, index) => {
            const layout =
              index === 0
                ? 'lg:col-span-7 lg:row-span-2'
                : index === 1
                  ? 'lg:col-span-5'
                  : index === 2
                    ? 'lg:col-span-5'
                    : index === 3
                      ? 'lg:col-span-4'
                      : index === 4
                        ? 'lg:col-span-4'
                        : index === 5
                          ? 'lg:col-span-4'
                          : 'lg:col-span-6';

            return (
              <figure
                key={image.label}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-bgSecondary ${layout}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 flex w-full items-center justify-between p-4 sm:p-5">
                  <span className="rounded-full border border-primary/30 bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md sm:text-sm">
                    {image.label}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-lg font-bold text-black opacity-0 transition-all duration-300 group-hover:opacity-100">
                    +
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
