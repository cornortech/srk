import React from 'react';
import { Card, CardBody, Link } from '@nextui-org/react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Mail,
  Phone,
  Instagram,
  Youtube,
  Send,
  Clock3,
  MapPin,
} from 'lucide-react';

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const subject = String(data.get('subject') || '');
    const message = String(data.get('message') || '');

    const body = [`Name: ${name}`, `Email: ${email}`, '', message].join('\n');

    window.location.href = `mailto:srkcaregroup@gmail.com?subject=${encodeURIComponent(
      subject || 'Website inquiry'
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="min-h-screen bg-bgPrimary px-4 py-10 text-textPrimary sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Contact us
          </p>
          <h1 className="text-4xl font-bold sm:text-5xl">
            We would love to hear from you
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            Questions about courses, account access, partnerships, or support?
            Send us a message and our team will help.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,.65fr)]">
          <Card className="border border-white/5 bg-bgSecondary text-textPrimary">
            <CardBody className="p-6 sm:p-8">
              <h2 className="mb-6 text-2xl font-bold">Send a Message</h2>
              <form
                onSubmit={handleSubmit}
                className="grid gap-5 sm:grid-cols-2"
              >
                <label className="space-y-2 text-sm font-medium">
                  <span>Full name</span>
                  <input
                    name="name"
                    required
                    placeholder="Enter your name"
                    className="h-12 w-full rounded-xl border border-gray-700 bg-black/20 px-4 text-textPrimary outline-none transition focus:border-primary"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  <span>Email address</span>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="h-12 w-full rounded-xl border border-gray-700 bg-black/20 px-4 text-textPrimary outline-none transition focus:border-primary"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium sm:col-span-2">
                  <span>Subject</span>
                  <input
                    name="subject"
                    required
                    placeholder="How can we help?"
                    className="h-12 w-full rounded-xl border border-gray-700 bg-black/20 px-4 text-textPrimary outline-none transition focus:border-primary"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium sm:col-span-2">
                  <span>Message</span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Write your message here..."
                    className="w-full resize-y rounded-xl border border-gray-700 bg-black/20 px-4 py-3 text-textPrimary outline-none transition focus:border-primary"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-bold text-black transition hover:brightness-110 sm:col-span-2"
                >
                  <Send className="h-5 w-5" />
                  Open in My Email App
                </button>
                <p className="text-sm text-gray-400 sm:col-span-2">
                  This opens your email app with the message filled in; press
                  send there. No email app? Write to srkcaregroup@gmail.com
                  from any mail service.
                </p>
              </form>
            </CardBody>
          </Card>

          <div className="space-y-5">
            <Card className="border border-white/5 bg-bgSecondary text-textPrimary">
              <CardBody className="p-6">
                <h2 className="mb-5 text-xl font-bold text-primary">
                  Contact Information
                </h2>
                <div className="space-y-5">
                  <a
                    href="mailto:srkcaregroup@gmail.com"
                    className="flex items-center gap-3 text-gray-200 hover:text-primary"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span>
                      <small className="block text-xs text-gray-400">
                        Email
                      </small>
                      srkcaregroup@gmail.com
                    </span>
                  </a>
                  <a
                    href="tel:+9779769223013"
                    className="flex items-center gap-3 text-gray-200 hover:text-primary"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Phone className="h-5 w-5" />
                    </span>
                    <span>
                      <small className="block text-xs text-gray-400">
                        Phone
                      </small>
                      +977 976-9223013
                    </span>
                  </a>
                  <div className="flex items-center gap-3 text-gray-200">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Clock3 className="h-5 w-5" />
                    </span>
                    <span>
                      <small className="block text-xs text-gray-400">
                        Support hours
                      </small>
                      Every day, 7:00 AM–11:00 PM
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-200">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span>
                      <small className="block text-xs text-gray-400">
                        Location
                      </small>
                      Modi-2, Parbat, Nepal
                    </span>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="border border-white/5 bg-bgSecondary text-textPrimary">
              <CardBody className="p-6">
                <h2 className="mb-4 text-xl font-bold text-primary">
                  Follow Us
                </h2>
                <div className="flex gap-3">
                  <Link
                    href="https://www.instagram.com/thesrkuniversity/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary transition hover:bg-primary hover:text-black"
                  >
                    <Instagram className="h-5 w-5" />
                  </Link>
                  <Link
                    href="https://youtube.com/@thesrkuniversity.com1"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary transition hover:bg-primary hover:text-black"
                  >
                    <Youtube className="h-5 w-5" />
                  </Link>
                </div>
              </CardBody>
            </Card>

            <div className="flex items-center gap-3 rounded-2xl border border-gray-700 px-5 py-4 text-sm text-gray-400">
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              Operated by SRK Industries Pvt. Ltd. (OCR Reg. No. 357208)
            </div>
          </div>
        </div>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Course and account help',
              body: 'Problems logging in, a course that will not open, a video that will not play, or questions about what your plan includes. Tell us your registered email address, the course and lesson you were on, and the device and browser you are using, so we can reproduce the problem quickly.',
            },
            {
              title: 'Payments and enrollment',
              body: 'Questions about plans, payment verification, or a payment that has not been matched to your account yet. Include your registered email address, the payment method (bank transfer, eSewa or Khalti), the amount and date, and a screenshot of your receipt.',
            },
            {
              title: 'Partnerships and feedback',
              body: 'Schools, businesses and creators who want to work with us, people interested in teaching a course, and anyone with suggestions for new courses or articles. We read every message and use your feedback to decide what to build next.',
            },
          ].map((item) => (
            <Card key={item.title} className="border border-white/5 bg-bgSecondary text-textPrimary">
              <CardBody className="p-6">
                <h2 className="mb-3 text-xl font-bold text-primary">{item.title}</h2>
                <p className="leading-7 text-gray-300">{item.body}</p>
              </CardBody>
            </Card>
          ))}
        </section>

        <section className="mt-12 space-y-4 leading-7 text-gray-300">
          <h2 className="text-2xl font-bold text-textPrimary">Before you write to us</h2>
          <p>
            <strong className="text-textPrimary">When to expect a reply:</strong> we aim to answer
            emails within 24 hours. Phone support is open every day from 7:00 AM to 11:00 PM (Nepal
            time). Payments are checked by our team by hand and are usually verified within 1 day.
          </p>
          <p>
            Many common questions, such as how to reset your password, how
            payment verification works, and where to find your courses, are
            already answered on our{' '}
            <RouterLink to="/faq" className="text-primary hover:underline">FAQ page</RouterLink>{' '}
            and in the{' '}
            <RouterLink to="/help" className="text-primary hover:underline">Help Center</RouterLink>.
            Checking there first is often the fastest way to get an answer.
          </p>
          <p>
            We reply to messages in the order they arrive. Our support team is
            available every day from 7 AM to 11 PM (Nepal time). Please send each question
            once; sending the same message through several channels does not
            make the reply faster. For your safety, we will never ask for your
            password, and you should never send it to anyone claiming to be
            from SRK University.
          </p>
          <p>
            Looking for free learning material? Our{' '}
            <RouterLink to="/articles" className="text-primary hover:underline">Articles</RouterLink>{' '}
            section has step-by-step guides on design, video editing, digital
            marketing, communication and career skills, open to everyone
            without an account.
          </p>
        </section>
      </div>
    </main>
  );
}
