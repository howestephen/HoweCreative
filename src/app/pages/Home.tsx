import { useSearchParams } from "react-router";
import { useEffect } from "react";
import { Masthead, ProfileIntroduction } from "../concept/Masthead";
import { WorkIndex } from "../concept/WorkIndex";
import { Capabilities } from "../concept/Capabilities";
import { Experience } from "../concept/Experience";
import { ContactFoot } from "../concept/ContactFoot";
import { scrollToSection } from "../lib/navigation-scroll";

import { useHomeReveals } from "../lib/scroll-reveal";

export function Home() {
  const [params] = useSearchParams();
  const root = useHomeReveals(params.get("discipline"));
  // Arriving from another page with #section (the header links on the
  // archive), scroll to it once the page has rendered.
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) scrollToSection(section, "instant");
  }, []);

  return (
    <div ref={root} className="w-full">
      <Masthead />
      <ProfileIntroduction />
      <WorkIndex />
      <Capabilities />
      <Experience />
      <ContactFoot />
    </div>
  );
}
