
import { Check, Minus } from "lucide-react";

import { comparison } from "./pricing-data";

function ComparisonValue({
  value,
}: {
  value: string | boolean;
}) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex text-burgundy">
        <Check size={18} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    ) : (
      <span className="inline-flex text-muted">
        <Minus size={18} aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }

  return <span>{value}</span>;
}

export function PricingComparison() {
  return (
    <div className="mt-20">
      <div className="mb-8 text-center">
        <h3 className="
          font-display text-4xl text-wine
        ">
          Find your perfect fit.
        </h3>

        <p className="mt-3 text-sm text-muted">
          A closer look at every possibility.
        </p>
      </div>

      <div
        role="region"
        aria-label="Pricing plan comparison"
        tabIndex={0}
        className="
          overflow-x-auto rounded-[28px]
          border border-border bg-white
        "
      >
        <table className="
          w-full min-w-[620px]
          border-collapse text-sm
        ">
          <caption className="sr-only">
            Velora pricing plan features
          </caption>

          <thead>
            <tr className="border-b border-border">
              <th
                scope="col"
                className="p-5 text-left text-muted"
              >
                Features
              </th>

              <th scope="col" className="p-5 text-wine">
                Essential
              </th>

              <th
                scope="col"
                className="bg-burgundy p-5 text-white"
              >
                Studio
              </th>

              <th scope="col" className="p-5 text-wine">
                Team
              </th>
            </tr>
          </thead>

          <tbody>
            {comparison.map((item) => (
              <tr
                key={item.label}
                className="
                  border-b border-border
                  last:border-b-0 hover:bg-ivory
                "
              >
                <th
                  scope="row"
                  className="
                    p-5 text-left font-medium text-wine
                  "
                >
                  {item.label}
                </th>

                <td className="p-5 text-center text-wine">
                  <ComparisonValue
                    value={item.essential}
                  />
                </td>

                <td className="
                  bg-blush/30 p-5
                  text-center text-wine
                ">
                  <ComparisonValue
                    value={item.studio}
                  />
                </td>

                <td className="p-5 text-center text-wine">
                  <ComparisonValue value={item.team} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
