import { Expand } from "lucide-react";
import { ShotInspector } from "./ShotInspector";
import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { Lightbox } from "../components/Lightbox";
import { portfolioProjects } from "../data/portfolio";
import { gallery, home } from "../data/site-content.json";
import { imageVariants, srcSetFor } from "../lib/responsive-image";
import { usePageGallery } from "../lib/usePageGallery";

const { capabilities } = home;

export function Capabilities() {
  const { viewer, open, close, step } = usePageGallery();
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="scroll-mt-14 bg-linen">
      <div className="page-frame section-space">
        <HomeSectionTitle id="capabilities-title" title={capabilities.heading} accentFirst />
        <div className="practice-book">
          {capabilities.examples.map((example) => {
            const project = portfolioProjects.find((item) => item.slug === example.project);
            const samples = (example.frames ?? []).flatMap((frame) => {
              const media = project?.media?.find((item) => item.src === frame.src);
              return media ? [{ label: frame.label, media }] : [];
            });
            return (
              <article key={example.project} aria-labelledby={`method-${example.project}`} className="practice-spread">
                <div>
                  <p className="label-mono text-secondary">{example.label}</p>
                  <h3 id={`method-${example.project}`} data-home-entry className="practice-title mt-3">
                    <span className="home-line">{example.title}</span>
                  </h3>
                  <p className="mt-3 max-w-[49ch] leading-relaxed text-foreground">{example.approach}</p>
                </div>
                {example.shot ? (
                  <ShotInspector shot={example.shot} project={project?.title ?? example.label} />
                ) : (
                  <figure className="practice-evidence" data-practice={example.project}>
                    <div className="practice-pair">
                      {samples.map(({ label, media }, index) => {
                        const size = imageVariants(media.src);
                        return (
                          <button
                            type="button" key={media.src} className="practice-sample group text-left"
                            aria-haspopup="dialog" aria-label={`${gallery.viewLarger} ${label}`}
                            onClick={(event) => open(project?.title ?? example.label, samples.map((sample) => sample.media), index, event.currentTarget)}
                          >
                            <span className="practice-frame">
                              <img src={media.src} srcSet={srcSetFor(media.src)}
                                sizes="auto, (min-width: 768px) 260px, 46vw" width={size?.w} height={size?.h}
                                alt={media.alt} loading="lazy" decoding="async"
                              />
                            </span>
                            <span className="practice-caption">{label}<Expand size={12} aria-hidden /></span>
                          </button>
                        );
                      })}
                    </div>
                    <figcaption className="practice-credit">{project?.title}</figcaption>
                  </figure>
                )}
              </article>
            );
          })}
        </div>
      </div>
      {viewer && <Lightbox {...viewer} onClose={close} onStep={step} />}
    </section>
  );
}
