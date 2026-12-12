
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Search,
  ArrowLeft,
  ArrowRight,
  SearchX,
} from "lucide-react";

import {
  categories,
  templates,
  type Category,
  type FormTemplate,
} from "./templates-data";

import { TemplateCard } from "./template-card";
import { TemplatePreview } from "./template-preview";

import { useBuilderDispatch } from "../builder/builder-context";
import { cn } from "@/lib/utils";

export function TemplatesGallery() {
  const [category, setCategory] =
    useState<Category>("All");

  const [query, setQuery] = useState("");

  const [selected, setSelected] =
    useState<FormTemplate | null>(null);

  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoNext, setCanGoNext] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);

  const reduceMotion = useReducedMotion();
  const dispatch = useBuilderDispatch();

  const normalizedQuery =
    query.trim().toLowerCase();

  const filteredTemplates = templates.filter(
    (template) => {
      const matchesCategory =
        category === "All" ||
        template.category === category;

      const matchesSearch =
        `${template.title} ${template.description} ${template.category}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    }
  );

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    function updateControls() {
      if (!track) return;

      setCanGoBack(track.scrollLeft > 1);

      setCanGoNext(
        track.scrollLeft + track.clientWidth <
          track.scrollWidth - 2
      );
    }

    track.scrollTo({
      left: 0,
      behavior: "instant",
    });

    updateControls();

    track.addEventListener("scroll", updateControls);

    const observer =
      new ResizeObserver(updateControls);

    observer.observe(track);

    return () => {
      track.removeEventListener(
        "scroll",
        updateControls
      );

      observer.disconnect();
    };
  }, [category, query]);

  function scrollGallery(direction: -1 | 1) {
    const track = trackRef.current;

    if (!track) return;

    const firstCard =
      track.firstElementChild;

    const cardWidth =
      firstCard?.getBoundingClientRect().width ??
      track.clientWidth;

    track.scrollBy({
      left: direction * (cardWidth + 20),
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  function useTemplate(template: FormTemplate) {
    dispatch({
      type: "LOAD_TEMPLATE",
      title: template.title,
      color: template.color,
      fields: template.fields.map((field) => ({
        ...field,
        id: crypto.randomUUID(),
      })),
    });

    setSelected(null);

    document
      .getElementById("builder-heading")
      ?.focus({ preventScroll: true });

    document
      .getElementById("builder")
      ?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
  }

  return (
    <div>
      {/* Search and filters */}

      <div className="
        mb-8 flex flex-col gap-5
        lg:flex-row lg:items-center
        lg:justify-between
      ">
        <div
          aria-label="Filter templates by category"
          className="
            flex w-fit max-w-full flex-wrap
            gap-1 rounded-[24px]
            border border-border bg-white/60 p-1.5
          "
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={cn(
                `
                  relative isolate rounded-full
                  px-4 py-2.5 text-sm font-medium
                  transition-colors
                `,
                category === item
                  ? "text-white"
                  : "text-wine hover:text-burgundy"
              )}
            >
              {category === item && (
                <motion.span
                  layoutId="active-template-category"
                  className="
                    absolute inset-0 -z-10
                    rounded-full bg-burgundy
                  "
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 400,
                          damping: 35,
                        }
                  }
                />
              )}

              {item}
            </button>
          ))}
        </div>

        <div className="
          flex w-full items-center gap-3
          rounded-full border border-border
          bg-white px-5 py-3
          lg:max-w-xs
        ">
          <Search
            size={18}
            className="shrink-0 text-burgundy"
          />

          <input
            type="search"
            aria-label="Search templates"
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            placeholder="Find your perfect template..."
            className="
              min-w-0 flex-1 bg-transparent
              text-sm text-wine outline-none
            "
          />
        </div>
      </div>

      {/* Results and carousel controls */}

      <div className="
        mb-5 flex items-center justify-between
      ">
        <p
          aria-live="polite"
          className="text-sm text-muted"
        >
          {filteredTemplates.length} templates
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous templates"
            disabled={!canGoBack}
            onClick={() => scrollGallery(-1)}
            className="
              flex size-11 items-center justify-center
              rounded-full border border-border
              bg-white text-burgundy
              hover:bg-blush disabled:opacity-40
            "
          >
            <ArrowLeft size={19} />
          </button>

          <button
            type="button"
            aria-label="Next templates"
            disabled={!canGoNext}
            onClick={() => scrollGallery(1)}
            className="
              flex size-11 items-center justify-center
              rounded-full bg-burgundy text-white
              hover:bg-wine disabled:opacity-40
            "
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>

      {/* Carousel */}

      <div
        ref={trackRef}
        className="
          flex snap-x snap-mandatory gap-5
          overflow-x-auto pb-6
          [scrollbar-width:thin]
          [scrollbar-color:#D79BAA_transparent]
        "
      >
        {filteredTemplates.map((template) => (
          <motion.div
            key={template.id}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
            }}
            className="
              w-[85%] shrink-0 snap-start
              sm:w-[calc(50%-10px)]
              lg:w-[calc((100%-40px)/3)]
            "
          >
            <TemplateCard
              template={template}
              onPreview={setSelected}
            />
          </motion.div>
        ))}
      </div>

      {/* Empty state */}

      {filteredTemplates.length === 0 && (
        <div className="
          flex min-h-64 flex-col
          items-center justify-center
          rounded-[28px] border
          border-dashed border-rose
          bg-white/50 p-8 text-center
        ">
          <SearchX
            size={38}
            className="mb-4 text-burgundy"
          />

          <h3 className="
            font-display text-2xl text-wine
          ">
            No templates found.
          </h3>

          <p className="
            mt-2 text-sm text-muted
          ">
            Try a different keyword or category.
          </p>

          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="
              mt-5 rounded-full bg-burgundy
              px-5 py-2.5 text-sm text-white
            "
          >
            Clear filters
          </button>
        </div>
      )}

      <TemplatePreview
        template={selected}
        onClose={() => setSelected(null)}
        onUseTemplate={useTemplate}
      />
    </div>
  );
}
