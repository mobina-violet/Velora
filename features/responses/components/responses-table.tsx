import type { FormField } from "@/features/forms/types";

import { formatAnswer } from "../lib/format-answer";

import type { FormResponse } from "../server/get-form-responses";

import { DeleteResponseButton } from "./delete-response-button";
import { LocalTime } from "./local-time";

type ResponsesTableProps = {
  formId: string;
  fields: FormField[];
  responses: FormResponse[];
};

export function ResponsesTable({
  formId,
  fields,
  responses,
}: ResponsesTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-[#ead6db] bg-white/75 print:overflow-visible print:rounded-none print:border-neutral-400">
      <table className="w-full min-w-max text-left text-sm print:min-w-0 print:text-xs">
        <caption className="sr-only">Form responses</caption>

        <thead>
          <tr className="border-b border-[#ead6db] bg-blush/40">
            <th
              scope="col"
              className="whitespace-nowrap px-5 py-3 text-xs font-semibold uppercase tracking-wide text-burgundy print:whitespace-normal print:px-2 print:py-2"
            >
              Submitted
            </th>

            {fields.map((field) => (
              <th
                key={field.id}
                scope="col"
                className="whitespace-nowrap px-5 py-3 text-xs font-semibold uppercase tracking-wide text-burgundy print:whitespace-normal print:px-2 print:py-2"
              >
                {field.label}
              </th>
            ))}

            <th scope="col" className="px-5 py-3 print:hidden">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {responses.map((response) => (
            <tr
              key={response.id}
              className="border-b border-[#ead6db]/70 align-top last:border-0"
            >
              <td className="whitespace-nowrap px-5 py-4 text-muted print:px-2 print:py-2">
                <LocalTime value={response.submitted_at} />
              </td>

              {fields.map((field) => {
                const text = formatAnswer(field, response.answers[field.id]);

                return (
                  <td
                    key={field.id}
                    className="max-w-xs whitespace-pre-wrap wrap-break-word px-5 py-4 text-wine print:max-w-none print:px-2 print:py-2"
                  >
                    {text || <span className="text-muted/60">—</span>}
                  </td>
                );
              })}

              <td className="px-3 py-3 text-right print:hidden">
                <DeleteResponseButton
                  formId={formId}
                  responseId={response.id}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}