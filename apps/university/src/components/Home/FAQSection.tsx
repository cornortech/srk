import { useState } from "react";
import { CERTIFICATE_NOTE } from "../CertificateNote";

export function FAQSection() {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const faqs = [
    {
      question: "Who teaches the courses?",
      answer:
        "Our courses are delivered by experienced instructors with practical knowledge and industry experience.",
    },
    {
      question: "Do I need to purchase every course separately?",
      answer:
        "No. Your access depends on the plan you choose. Each plan includes a different number of courses, and you pay once, in NPR including tax.",
    },
    {
      question: "How long can I access my courses?",
      answer:
        "Once our team has verified your payment, you get lifetime access to the courses included in your plan. There is no monthly fee and no renewal.",
    },
    {
      question: "Is lifetime access available?",
      answer:
        "Yes. Every plan is a one-time payment, and access to the courses in your plan does not expire. Access starts after our team has checked your payment, which usually takes up to 1 day.",
    },
    {
      question: "Is the certificate a degree?",
      answer: CERTIFICATE_NOTE,
    },
    {
      question: "How can I get support if I need help?",
      answer:
        "Our support team is available to assist you with technical questions, course access, and general learning support.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndexes((prevIndexes) =>
      prevIndexes.includes(index)
        ? prevIndexes.filter((i) => i !== index)
        : [...prevIndexes, index]
    );
  };

  return (
    <div className="   pb-12 ">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-center text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className=" border-b-4 border-[#333]"
              data-aos="fade-up"
              data-aos-duration="1200"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className={`flex w-full items-center justify-between p-4 text-left transition-colors ${
                  openIndexes.includes(index)
                    ? "bg-custom-gradient text-black"
                    : "text-white"
                }`}
              >
                <span className="text-lg ">{faq.question}</span>
                <span className="text-white">
                  {openIndexes.includes(index) ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform"
                    >
                      <path d="M5 12h14" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                  )}
                </span>
              </button>
              <div
                className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndexes.includes(index)
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="p-4 text-white/90 text-left">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
