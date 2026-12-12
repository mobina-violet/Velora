
import Image from "next/image";

import {
  ArrowUpRight,
  Layers3,
  Eye,
} from "lucide-react";

import type { FormTemplate } from "./templates-data";

type TemplateCardProps = {
  template: FormTemplate;
  onPreview: (template: FormTemplate) => void;
};

export function TemplateCard({
  template,
  onPreview,
}: TemplateCardProps) {
  return (
    <article
      className="
        group flex h-full min-w-0 flex-col
        overflow-hidden rounded-[26px]
        border border-border bg-white
        shadow-sm transition-shadow duration-500
        hover:shadow-xl hover:shadow-burgundy/10
        motion-reduce:transition-none
      "
    >
      <div
        className="
          relative aspect-[4/3] overflow-hidden
        "
        style={{ backgroundColor: template.color }}
      >
        {template.image ? (
          <Image
            src={template.image}
            alt={`${template.title} design`}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 360px"
            className="
              object-cover transition-transform duration-700
              motion-safe:group-hover:scale-105
              motion-reduce:transition-none
            "
          />
        ) : (
          <div className="
            flex h-full items-center justify-center
            bg-linear-to-br from-transparent to-black/20
            p-6
          ">
            <div className="
              w-full max-w-48 rotate-[-5deg]
              space-y-3 rounded-2xl bg-ivory
              p-5 shadow-xl
              transition-transform duration-500
              motion-safe:group-hover:rotate-0
              motion-reduce:transition-none
            ">
              <h4 className="
                font-display text-xl text-wine
              ">
                {template.title}
              </h4>

              {template.fields.map((field) => (
                <div key={field.label}>
                  <p className="mb-1 text-[9px] text-muted">
                    {field.label}
                  </p>
                  <div className="
                    h-4 rounded border border-border
                    bg-white
                  "/>
                </div>
              ))}

              <div
                className="h-4 rounded"
                style={{
                  backgroundColor: template.color,
                }}
              />
            </div>
          </div>
        )}

        <span className="
          absolute left-4 top-4 rounded-full
          bg-white/90 px-3 py-1.5
          text-xs font-medium text-wine
          backdrop-blur-md
        ">
          {template.category}
        </span>

        <button
          type="button"
          aria-label={`Preview ${template.title}`}
          onClick={() => onPreview(template)}
          className="
            absolute bottom-4 right-4 flex
            size-11 items-center justify-center
            rounded-full bg-white text-burgundy
            shadow-lg transition-transform
            motion-safe:group-hover:-translate-y-1
            motion-reduce:transition-none
          "
        >
          <Eye size={19} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="
          font-display text-2xl text-wine
        ">
          {template.title}
        </h3>

        <p className="
          mt-2 text-sm leading-relaxed text-muted
        ">
          {template.description}
        </p>

        <div className="
          mt-auto flex items-center justify-between
          gap-3 pt-6
        ">
          <span className="
            flex items-center gap-2 text-xs text-muted
          ">
            <Layers3 size={15} />
            {template.fields.length} fields
          </span>

          <button
            type="button"
            onClick={() => onPreview(template)}
            className="
              flex items-center gap-2
              rounded-full bg-blush/60
              px-4 py-2 text-sm font-medium
              text-burgundy transition-colors
              hover:bg-blush
            "
          >
            Preview
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
