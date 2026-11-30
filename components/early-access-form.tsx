"use client";

import { useEffect, useRef } from "react";

const formId = "e9b7bc44-eca5-11f1-b815-e7c083defe01";

// EmailOctopus draws the form where its script tag sits, so the tag is added inside our own box.
export function EarlyAccessForm() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = box.current;
    if (!target) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://eocampaign1.com/form/${formId}.js`;
    script.dataset.form = formId;
    target.appendChild(script);
    return () => target.replaceChildren();
  }, []);

  return <div ref={box} className="cqSignupForm" />;
}
