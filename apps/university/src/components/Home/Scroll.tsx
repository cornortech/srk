"use client";

import React, { useEffect, useState } from "react";
import { cn } from "../../lib/utils";

function formatDate(dateStr: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
  index,
}: {
  items: {
    quote: string;
    name: string;
    theme: string;
    date: string;
    title: string;
    avatar?: string;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
  index: number;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
  }, []);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);
      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });
      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      containerRef.current.style.setProperty(
        "--animation-direction",
        direction === "left" ? "forwards" : "reverse"
      );
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      const duration = speed === "fast" ? "20s" : speed === "normal" ? "40s" : "80s";
      containerRef.current.style.setProperty("--animation-duration", duration);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={{ willChange: "transform" }}
      >
        {items.map((item, itemIdx) => (
          <li
            className="relative w-[350px] max-w-full shrink-0 rounded-2xl border border-b-0 border-zinc-200 bg-[linear-gradient(180deg,#fafafa,#f5f5f5)] px-8 py-6 md:w-[450px] dark:border-zinc-700 dark:bg-[linear-gradient(180deg,#27272a,#18181b)]"
            key={item.name + itemIdx}
          >
            <blockquote className="flex flex-col gap-y-2 items-start">
              <div className="relative z-20 mt-2 flex flex-row items-center">
                <div className="flex items-start gap-x-2">
                  {item.avatar ? (
                    <img
                      className="h-12 w-12 rounded-full border-2 border-primary/40 object-cover"
                      src={item.avatar}
                      alt={`${item.name} profile`}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span
                      role="img"
                      aria-label={`${item.name} initials`}
                      className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary/40 bg-primary/15 text-sm font-semibold text-primary"
                    >
                      {item.name
                        .split(/\s+/)
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join('')
                        .toUpperCase()}
                    </span>
                  )}
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-semibold text-neutral-800 dark:text-white">
                      {item.name}
                    </span>
                    <span className="text-xs text-neutral-500 dark:text-gray-400">
                      {item.title}
                    </span>
                    <span className="text-xs leading-[1.6] font-normal text-neutral-500 dark:text-gray-400">
                      {formatDate(item.date)}
                    </span>
                  </div>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="user-select-none pointer-events-none absolute -top-0.5 -left-0.5 -z-1 h-[calc(100%_+_4px)] w-[calc(100%_+_4px)]"
              />
              <span className="relative z-20 text-start text-md font-bold leading-[1.6] text-neutral-800 dark:text-gray-100">
                {index === 1 ? "❤️" : "💥"} {item.theme}
              </span>
              <span className="relative z-20 text-start text-sm leading-[1.6] font-normal text-neutral-800 dark:text-gray-100">
                {item.quote}
              </span>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
};
