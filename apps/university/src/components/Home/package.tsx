import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
} from "@nextui-org/react";
import { Check, ArrowRight } from "lucide-react";
import { PrimaryButton } from "../ReusableComponents";
import { AnimationButton } from "../AnimationButton";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { getAllPackagesApi } from "../../lib/apiClient";
import { useQuery } from "@tanstack/react-query";
import { TPackage } from "../../lib/types/entities";
import { formatPrice, ONE_TIME, TAX_NOTE, planFeatureText } from "../../lib/formatPrice";

export const Package = ({ packages }: { packages: TPackage[] }) => {
  const navigate = useNavigate();

  return (
    <div
      className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-16 justify-center items-stretch p-8"
      data-aos="zoom-in"
      data-aos-easing="linear"
      data-aos-duration="600"
    >
      {packages &&
        packages.length > 1 &&
        packages?.map((pkg, index) => (
          <Card
            key={index}
            className="w-full md:w-80 bg-bgSecondary filter drop-shadow-[0_2px_6px_#b68938]  text-textPrimary hover:scale-105 duration-500 cursor-pointer"
            // style={{
            //   boxShadow:
            //     "0 0 0 1px #ddb66e, 0 4px 6px -1px rgba(221, 182, 110, 0.1), 0 2px 4px -1px rgba(221, 182, 110, 0.06)",

            // }}
          >
            <CardHeader className="flex flex-col items-start px-4 p pt-6 pb-4 space-y-3">
              <h2 className="text-2xl font-bold text-textSecondary">
                {pkg.title}
              </h2>
              <p className="text-3xl font-bold mt-2">{formatPrice(pkg.currency, pkg.price)}</p>
              <p className="text-xs text-gray-400 -mt-1">{ONE_TIME}, {TAX_NOTE}</p>
              <PrimaryButton
                // label={pkg.buttonText}
                label="Buy Now"
                radius="md"
                className="w-full"
                onclick={() => {
                  navigate(`/packages/${pkg._id}`);
                }}
              />
            </CardHeader>
            <Divider className="bg-[#ddb66e] opacity-50" />
            <CardBody className="px-4 py-6">
              <ul className="space-y-3">
                <h2>Packages</h2>
                {/* {pkg.features?.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 mr-2 text-primary" />

                    <span>{feature}</span>
                  </li>
                ))} */}
                {pkg.features
                  .filter((feature) => !/Ultimate SRK VIP/i.test(feature.text))
                  .map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    {feature.included ? (
                      <Check className="w-5 h-5 mr-2 text-primary" />
                    ) : (
                      <span className="w-5 h-5 mr-2" />
                    )}
                    <span
                      className={clsx(
                        feature.included ? "" : "text-red-400 line-through",
                        "text-sm"
                      )}
                    >
                      {planFeatureText(feature.text)}
                    </span>
                  </li>
                ))}
              </ul>
            </CardBody>
            <CardFooter className="px-4 pb-6"></CardFooter>
          </Card>
        ))}
    </div>
  );
};

export function PackageSection() {
  let { data: packages, isLoading } = useQuery<TPackage[]>({
    queryKey: ["packages"],
    queryFn: async () => {
      const data = await getAllPackagesApi();
      return data;
    },
  });
  const navigate = useNavigate();

  const srkLitePackageId = "67d2e42d2033036da8f85204";

  if (isLoading) {
    return (
      <div className="w-full bg-bgSecondary pb-6 py-4">
        <div className="max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <h2 className="text-3xl font-extrabold text-white mb-4">Course Plans</h2>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-16 justify-center items-stretch p-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-full md:w-80 bg-bgSecondary border border-primary/20 rounded-xl h-96 animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!packages) {
    return null;
  }

  const litePlan = packages?.find((p) => p._id === srkLitePackageId);
  if (packages) {
    packages = packages?.filter((p) => p._id !== srkLitePackageId);
  }

  return (
    <>
      <div className="w-full bg-bgSecondary pb-6  py-4">
        <div className="max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <h2 className="text-3xl font-extrabold text-[#ffffff] mb-3">
              Course Plans
            </h2>
            <p className="mx-auto max-w-2xl text-gray-300">
              Each plan is a one-time payment in NPR, including tax. Access starts
              once our team has verified your payment and does not expire.
            </p>
            <Package packages={packages} />
            {litePlan && (
              <p className="mt-2 text-gray-300">
                Only need one course?{" "}
                <Link to={`/packages/${litePlan._id}`} className="text-primary hover:underline">
                  See {litePlan.title} ({formatPrice(litePlan.currency, litePlan.price)}, one-time)
                </Link>
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col items-center gap-1.5 mt-8 pt-6 border-t border-white/[0.05]">
          <Link
            to="/learn/choose-your-plan"
            className="group inline-flex items-center gap-2 px-6 py-3 border border-primary/40 text-primary/75 text-sm font-medium rounded transition-all duration-300 hover:border-primary hover:bg-primary hover:text-bgPrimary hover:scale-[1.04] hover:shadow-[0_0_20px_rgba(182,137,56,0.35)]"
          >
            Know More <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <span className="text-[11px] text-white/25">see what's included in each plan</span>
        </div>
      </div>
    </>
  );
}
