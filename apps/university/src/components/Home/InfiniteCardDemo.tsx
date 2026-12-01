'use client';

import { InfiniteMovingCards } from './Scroll';

export function InfiniteMovingCardsDemo() {
  return (
    <div className="h-[42rem] rounded-md flex flex-col antialiased bg-white dark:bg-bgTernary dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards
        items={testimonialsFirstHalf}
        direction="right"
        speed="slow"
        pauseOnHover
        index={1}
      />
      <InfiniteMovingCards
        items={testimonialsSecondHalf}
        direction="left"
        speed="slow"
        pauseOnHover
        index={2}
      />
    </div>
  );
}

const testimonialsFirstHalf = [
  {
    quote:
      'The lessons are clear, practical, and easy to follow. I was able to improve my Photoshop and Illustrator skills by working on real projects instead of only watching videos.',
    name: 'Rohit Chettri',
    title: 'Basic Package Learner',
    theme: 'Photoshop and Illustrator',
    avatar: '/gallery/RohitChhetri.jpg',
    date: '2025-06-20',
  },
  {
    quote:
      'The flexible learning schedule allowed me to study after work. The Digital Marketing course gave me practical knowledge that I could apply to my daily tasks.',
    name: 'Arjun Thapa',
    title: 'Basic Package Learner',
    theme: 'Flexible Learning',
    avatar: '/gallery/arjunThapa.jpg',
    date: '2025-04-21',
  },
  {
    quote:
      'I joined the video editing courses with no previous experience. The step-by-step lessons made learning simple, and I now edit videos with much more confidence.',
    name: 'Anjali Shrestha',
    title: 'Standard Package Learner',
    theme: 'Premiere Pro',
    avatar: '/gallery/anjaliShrestha.jpg',
    date: '2025-04-21',
  },
  {
    quote:
      'The instructors explain every topic clearly, and the course materials are well structured. I especially enjoyed the practical exercises and live learning sessions.',
    name: 'Rabin Gurung',
    title: 'Standard Package Learner',
    theme: 'Live Learning Sessions',
    date: '2025-03-21',
  },
  {
    quote:
      'The platform is easy to use, and the lessons are engaging. I appreciated the support from the instructors whenever I had questions.',
    name: 'Suman Tamang',
    title: 'Standard Package Learner',
    theme: 'Instructor Support',
    avatar: '/gallery/sumanTamang.jpg',
    date: '2025-03-12',
  },
];

const testimonialsSecondHalf = [
  {
    quote:
      'The courses focus on real-world skills rather than theory alone. I found the learning experience valuable for both my career and personal development.',
    name: 'Dipesh Lama',
    title: 'Premium Package Learner',
    theme: 'Practical Digital Skills',
    date: '2025-06-20',
  },
  {
    quote:
      'The membership gave me access to several useful courses in one place. The combination of live sessions and self-paced learning worked perfectly for my schedule.',
    name: 'Sumit Rai',
    title: 'Premium Package Learner',
    theme: 'Complete Course Access',
    avatar: '/gallery/sumitRai.jpg',
    date: '2025-04-21',
  },
  {
    quote:
      'The instructors shared practical examples that made every lesson easier to understand. I always received helpful guidance whenever I needed assistance.',
    name: 'Nischal Bhattarai',
    title: 'Pro Package Learner',
    theme: 'Expert Guidance',
    date: '2025-04-11',
  },
  {
    quote:
      'Being able to learn at my own pace made a big difference. The course structure was simple, organized, and suitable for busy professionals.',
    name: 'Kiran Pokharel',
    title: 'Pro Package Learner',
    theme: 'Study at Your Pace',
    date: '2025-04-03',
  },
  {
    quote:
      'SRK University offers quality courses with practical lessons that are easy to understand. It has been a valuable resource for improving my professional skills.',
    name: 'Bishal Subedi',
    title: 'Partner Programme Learner',
    theme: 'Supportive Community',
    avatar: '/gallery/bishalSubedi.jpg',
    date: '2025-03-20',
  },
];
