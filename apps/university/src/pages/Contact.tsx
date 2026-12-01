import React from 'react';
import { Card, CardBody, Link } from '@nextui-org/react';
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
                  Send Message
                </button>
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
                      Sunday–Friday, 9:00 AM–6:00 PM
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
              Operated by SRK Industries
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
