import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { Lightbox } from "../components/Lightbox";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { portfolioProjects } from "../data/portfolio";
import { gallery, home } from "../data/site-content.json";
import { usePageGallery } from "../lib/usePageGallery";

const { capabilities } = home;
const samples = capabilities.samples.flatMap(({ project, src, caption }) => {
  const study = portfolioProjects.find((item) => item.slug === project);
  const image = study?.media?.find((item) => item.type === "image" && item.src === src);
  return image ? [{ image, caption }] : [];
});
const images = samples.map(({ image }) => image);

export function Capabilities() {
  const { viewer, open, close, step } = usePageGallery();
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="scroll-mt-14 bg-linen">
      <div className="page-frame section-space">
        <HomeSectionTitle id="capabilities-title" title={capabilities.heading} accentFirst />
        <div className="practice-layout mt-6 sm:mt-9">
          <div className="practice-copy leading-relaxed">
            {capabilities.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="practice-samples">
            {samples.map(({ caption, image }, index) => (
              <figure key={image.src}>
                <button type="button" className="practice-sample" aria-haspopup="dialog"
                  aria-label={`${gallery.viewLarger} ${caption}`}
                  onClick={(event) => open(capabilities.heading, images, index, event.currentTarget)}>
                  <ResponsiveImage src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                </button>
                <figcaption className="practice-caption">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      {viewer && <Lightbox {...viewer} onClose={close} onStep={step} />}
    </section>
  );
}
