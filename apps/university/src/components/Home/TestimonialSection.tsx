import { InfiniteMovingCardsDemo } from './InfiniteCardDemo';

export function TestimonialCarousel() {
  return (
    <div
      className="w-full bg-bgTernary  mx-auto px-8 py-4  my-12"
      data-aos="fade-right"
      data-aos-duration="1200"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-center mb-2 text-textPrimary">
          Real Feedback from Our Learning Community
        </h2>
        <p>
          Discover how learners have strengthened their skills and achieved
          their goals through The SRK University.
        </p>
      </div>
      <InfiniteMovingCardsDemo />
    </div>
  );
}
