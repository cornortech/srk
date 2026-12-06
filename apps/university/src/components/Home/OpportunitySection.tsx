import { Button } from "@nextui-org/react";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { packages } from "../../Data/Packages";

// Shows the real plans straight from Data/Packages.ts so the homepage can never
// drift from the Packages page (names, prices and included features).
export default function OpportunitySection() {
  const navigate = useNavigate();

  return (
    <section className="relative flex flex-col items-center px-4 py-16 bg-[url('/team/sidelookDark.webp')] bg-no-repeat bg-cover bg-center">
      <div className="absolute inset-0 bg-black bg-opacity-70 z-10"></div>

      <div className="relative z-20 max-w-3xl text-center mb-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Plans
        </p>
        <h2 className="mt-2 text-3xl font-bold text-textPrimary">
          Choose the plan that fits your learning goals
        </h2>
        <p className="mt-3 text-gray-300 leading-7">
          Every plan gives you structured video courses and a course completion
          certificate. Higher plans add more courses, mentorship and support.
          Compare the details and pick what suits you.
        </p>
      </div>

      <div className="relative z-20 grid w-full max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="flex flex-col rounded-2xl border border-white/10 bg-bgSecondary p-6 text-white"
          >
            <h3 className="text-xl font-bold">{pkg.name}</h3>
            <p className="mt-2 text-2xl font-bold text-primary">{pkg.price}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm">
              {pkg.features
                .filter((f) => f.included)
                .map((f) => (
                  <li key={f.name} className="flex items-start gap-2 text-gray-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{f.name}</span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative z-20 mt-10 text-center">
        <Button
          className="px-8 py-6 text-sm font-semibold text-bgPrimary bg-custom-gradient"
          onPress={() => navigate("/packages")}
        >
          Compare all plans
        </Button>
        <p className="mt-3 text-sm text-gray-400">
          Questions before you enrol? Visit our{" "}
          <a href="/faq" className="text-primary hover:underline">
            FAQ
          </a>{" "}
          or{" "}
          <a href="/contact" className="text-primary hover:underline">
            contact us
          </a>
          .
        </p>
      </div>
    </section>
  );
}
