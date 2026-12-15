import { Link } from 'react-router-dom';

const steps = [
  {
    title: 'Create your account',
    text: 'Sign in and complete a one-time identity check before you start.',
  },
  {
    title: 'Pick a task',
    text: 'Your dashboard lists the tasks that are open to you, with clear instructions for each one.',
  },
  {
    title: 'Submit your proof',
    text: 'Finish the task and upload the proof that the instructions ask for.',
  },
  {
    title: 'Get reviewed and paid',
    text: 'Our team checks each submission. Approved tasks add to your balance, and you can ask for a payout.',
  },
];

const footerLinks = [
  { label: 'About', to: '/about' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'Getting started', to: '/getting-started' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms-and-conditions' },
];

export const TaskLandingPage = () => {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center">
          <img src="/task-logo.png" alt="SRK Task" className="w-36 object-contain" />
        </Link>
        <Link
          to="/login"
          className="rounded-full bg-[#e1ba73] px-6 py-2 text-sm font-bold text-black hover:bg-white transition-colors"
        >
          Log in
        </Link>
      </header>

      <section className="mx-auto max-w-3xl px-6 pt-16 pb-14 text-center">
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
          Simple online tasks, reviewed by a real team
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-gray-300">
          SRK Task lets approved members complete short online tasks and submit
          proof. Each submission is checked by our team before it counts.
        </p>
        <Link
          to="/login"
          className="mt-8 inline-block rounded-full bg-[#e1ba73] px-8 py-3 font-bold text-black hover:bg-white transition-colors"
        >
          Log in to get started
        </Link>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <h2 className="mb-6 text-2xl font-bold">How it works</h2>
        <ol className="space-y-5">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e1ba73] text-sm font-bold text-[#e1ba73]">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold">{step.title}</h3>
                <p className="text-gray-400">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-gray-500">
          Tasks and payouts depend on what is available and on the review
          result. Nothing is guaranteed.
        </p>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} SRK Task. All rights reserved.</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.map((l) => (
              <Link key={l.to} to={l.to} className="hover:text-[#e1ba73] transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap');
        body { background-color:#000; color:#fff; font-family:'Manrope',sans-serif; -webkit-font-smoothing:antialiased; }
      `,
        }}
      />
    </main>
  );
};
