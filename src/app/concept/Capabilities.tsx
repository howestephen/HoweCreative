import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { Lightbox } from "../components/Lightbox";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { portfolioProjects } from "../data/portfolio";
import { gallery, home } from "../data/site-content.json";
import { usePageGallery } from "../lib/usePageGallery";

const { capabilities } = home;
const practices = capabilities.practices.flatMap((practice) => {
  const study = portfolioProjects.find((item) => item.slug === practice.project);
  const image = study?.media?.find((item) => item.type === "image" && item.src === practice.src);
  return image ? [{ ...practice, image }] : [];
});
const images = practices.map(({ image }) => image);

export function Capabilities() {
  const { viewer, open, close, step } = usePageGallery();
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="scroll-mt-14 bg-linen">
      <div className="page-frame section-space">
        <HomeSectionTitle id="capabilities-title" title={capabilities.heading} accentFirst />
        <div data-home-entry className="entry-detail"><p className="section-lede">{capabilities.introduction}</p></div>
        <ul className="practice-grid">
          {practices.map(({ title, body, tools, caption, image }, index) => (
            <li key={title} data-home-entry className="min-w-0">
              <div className="entry-card">
                <button type="button" className="practice-sample" aria-haspopup="dialog"
                  aria-label={`${gallery.viewLarger} ${caption}`}
                  onClick={(event) => open(capabilities.heading, images, index, event.currentTarget)}>
                  <ResponsiveImage src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                </button>
                <div className="pt-4">
                  <h3 className="text-2xl leading-[1.12]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
                  <p className="tag-line mt-2.5">
                    {tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {viewer && <Lightbox {...viewer} onClose={close} onStep={step} />}
    </section>
  );
}
