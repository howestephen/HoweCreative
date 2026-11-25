import { ArrowRight, Maximize2 } from "lucide-react";
import { Link } from "react-router";

import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { Lightbox } from "../components/Lightbox";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { portfolioProjects } from "../data/portfolio";
import { gallery, home } from "../data/site-content.json";
import { usePageGallery } from "../lib/usePageGallery";

const { capabilities } = home;
const practices = capabilities.practices.flatMap((practice) => {
  const study = portfolioProjects.find((item) => item.slug === practice.project);
  if (!study) return [];

  const samples = practice.samples.flatMap((sample) => {
    const image = study.media?.find((item) => item.type === "image" && item.src === sample.src);
    return image ? [{ ...sample, image }] : [];
  });
  return [{ ...practice, study, samples }];
});
const images = practices.flatMap(({ samples }) => samples.map(({ image }) => image));

export function Capabilities() {
  const { viewer, open, close, step } = usePageGallery();
  return (
    <section id="capabilities" data-nav-surface="ink" aria-labelledby="capabilities-title" className="practice-section scroll-mt-14">
      <div className="page-frame section-space">
        <div className="practice-header">
          <HomeSectionTitle id="capabilities-title" title={capabilities.heading} />
          <p data-home-entry className="practice-intro"><span className="home-line">{capabilities.introduction}</span></p>
        </div>
        <ul className="practice-grid">
          {practices.map(({ title, body, study, samples }) => {
            const linkId = `practice-study-${study.slug}`;
            return (
              <li key={study.slug} className="min-w-0">
                <div className="entry-card practice" data-practice={study.slug}>
                  <div className="practice-content">
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                  <div className="practice-evidence">
                    {samples.map(({ label, image }) => (
                      <figure key={image.src} className="min-w-0">
                        <button type="button" className="practice-sample" aria-haspopup="dialog"
                          aria-label={`${gallery.viewLarger} ${image.alt ?? label}`}
                          onClick={(event) => open(capabilities.heading, images, images.indexOf(image), event.currentTarget)}>
                          <ResponsiveImage src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                          <span className="practice-zoom" aria-hidden="true"><Maximize2 size={13} /></span>
                        </button>
                        <figcaption>{label}</figcaption>
                      </figure>
                    ))}
                  </div>
                  <Link id={linkId} to={`/?study=${study.slug}`} preventScrollReset
                    state={{ studyOpenerId: linkId }} className="practice-link" aria-haspopup="dialog">
                    {study.title}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      {viewer && <Lightbox {...viewer} onClose={close} onStep={step} />}
    </section>
  );
}
