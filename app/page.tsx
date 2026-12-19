import { Archive, ArrowRight, ArrowUpRight, BookOpen, Box, Github } from "lucide-react";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import { QuickSearch } from "@/components/layout/QuickSearch";
import { LegacyRedirect } from "@/components/home/LegacyRedirect";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { ForesightPrefetchLink } from "@/components/ui/ForesightPrefetchLink";
import { DiscordIcon } from "@/components/ui/DiscordIcon";
import { LoadingImage } from "@/components/ui/LoadingImage";
import { buildDictionarySlug } from "@/lib/dictionary";
import { createCollectionPageJsonLd } from "@/lib/jsonLd";
import { archive, dictionary } from "@/lib/localCatalog";
import { getPostPreview } from "@/lib/previews";
import { siteConfig } from "@/lib/siteConfig";
import { channelLabel } from "@/lib/utils/strings";

const sections = [
  { name: "Design archive", href: "/archives/", description: siteConfig.pageDescriptions.archives },
  { name: "Dictionary", href: "/dictionary/", description: siteConfig.pageDescriptions.dictionary },
];

export default function Home() {
  const featured = archive.posts.find(post => post.entry.mainImagePath) ?? archive.posts[0];
  const preview = featured && getPostPreview(featured);
  const term = !featured ? dictionary.entries[0]?.index : undefined;
  const activeChannels = new Map<string, number>();
  for (const { channel } of archive.posts) {
    activeChannels.set(channel.code, (activeChannels.get(channel.code) ?? 0) + 1);
  }
  const channels = archive.channels.filter(channel => activeChannels.has(channel.code)).slice(0, 4);

  const homeJsonLd = createCollectionPageJsonLd({
    path: "/",
    title: siteConfig.siteName,
    description: siteConfig.siteDescription,
    type: "WebPage",
    numberOfItems: sections.length,
    items: sections.map(section => ({ ...section, url: section.href, type: "WebPage" })),
  });

  return (
    <>
      <PageJsonLd data={homeJsonLd} />
      <LegacyRedirect />
      <HeaderBar />
      <main id="main">
        <section className="wrap home-hero" aria-labelledby="home-heading">
          <div className="home-intro">
            <h1 id="home-heading">Break Blocks Better</h1>
            <p>Explore community-built designs that use Withers to automate block breaking and item collection in Minecraft.</p>
            <QuickSearch hero />
          </div>
          {featured ? (
            <ForesightPrefetchLink className="featured-design" href={`/archives/${featured.slug}/`}>
              <div className="featured-image">
                {preview ? <LoadingImage src={preview} alt="" fill unoptimized preload sizes="(max-width: 760px) 90vw, 36vw" /> : <Box size={44} strokeWidth={1} />}
              </div>
              <div className="featured-caption">
                <div>
                  <span className="eyeline">{featured.entry.codes[0]} · {channelLabel(featured.channel.name)}</span>
                  <strong>{featured.entry.name}</strong>
                </div>
                <ArrowUpRight size={22} aria-hidden="true" />
              </div>
            </ForesightPrefetchLink>
          ) : term && (
            <ForesightPrefetchLink className="featured-design featured-term" href={`/dictionary/${encodeURIComponent(buildDictionarySlug(term))}/`}>
              <div className="featured-caption">
                <span className="eyeline"><BookOpen size={17} /> Dictionary</span>
                <ArrowUpRight size={21} aria-hidden="true" />
              </div>
              <div className="featured-term-copy">
                <strong>{term.terms[0] || term.id}</strong>
                <p>{term.summary}</p>
              </div>
            </ForesightPrefetchLink>
          )}
        </section>

        <section className="home-explore">
          <div className="wrap">
            <h2 className="section-title">Explore the archive</h2>
            <div className="home-collections">
              <div className="home-collection">
                <div className="collection-heading">
                  <Archive aria-hidden="true" size={21} />
                  <h3><ForesightPrefetchLink href="/archives/">{sections[0].name}</ForesightPrefetchLink></h3>
                  <span>{archive.posts.length} {archive.posts.length === 1 ? "design" : "designs"}</span>
                </div>
                <p>{sections[0].description}</p>
                {channels.length > 0 && (
                  <ul className="home-channels">
                    {channels.map(channel => (
                      <li key={channel.code}>
                        <ForesightPrefetchLink href={`/archives/?channels=${encodeURIComponent(channel.code)}`}>
                          <span>{channelLabel(channel.name)}</span>
                          <small>{activeChannels.get(channel.code)}</small>
                          <ArrowRight size={15} aria-hidden="true" />
                        </ForesightPrefetchLink>
                      </li>
                    ))}
                  </ul>
                )}
                <ForesightPrefetchLink className="inline-link" href="/archives/">Browse designs <ArrowRight size={16} /></ForesightPrefetchLink>
              </div>
              {dictionary.entries.length > 0 && (
                <div className="home-collection">
                  <div className="collection-heading">
                    <BookOpen aria-hidden="true" size={21} />
                    <h3><ForesightPrefetchLink href="/dictionary/">{sections[1].name}</ForesightPrefetchLink></h3>
                    <span>{dictionary.entries.length} {dictionary.entries.length === 1 ? "term" : "terms"}</span>
                  </div>
                  <p>{sections[1].description}</p>
                  <ForesightPrefetchLink className="inline-link" href="/dictionary/">Look up a term <ArrowRight size={16} /></ForesightPrefetchLink>
                </div>
              )}
            </div>
          </div>
        </section>

        {(siteConfig.discordInviteUrl || siteConfig.repositoryUrl) && (
          <section className="wrap home-community">
            <div>
              <h2 className="section-title">Meet the community</h2>
              {siteConfig.discordInviteUrl && <p>Share a build, ask for help, or see what others are working on.</p>}
            </div>
            <div className="home-community-links">
              {siteConfig.discordInviteUrl && (
                <a className="button button-gold" href={siteConfig.discordInviteUrl} target="_blank" rel="noreferrer"><DiscordIcon /> Join Discord</a>
              )}
              {siteConfig.repositoryUrl && (
                <a className="button" href={siteConfig.repositoryUrl} target="_blank" rel="noreferrer"><Github size={18} /> View repository</a>
              )}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
