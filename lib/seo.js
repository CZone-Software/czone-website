const SITE = "https://www.czonesoftware.com";

export function pageMeta({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  keywords,
  twitterTitle,
  twitterDescription,
  image = false,
}) {
  const url = path === "/" ? `${SITE}/` : `${SITE}${path}`;
  const imageUrl = `${SITE}/og/home.jpg`;
  const imageMeta = {
    url: imageUrl,
    width: 1200,
    height: 630,
    alt: "IT professionals collaborating on cloud and infrastructure dashboards in a modern office, with the CZone Software logo on the glass wall",
  };

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: "CZone Software",
      ...(image ? { images: [imageMeta] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle || ogTitle,
      description: twitterDescription || ogDescription,
      ...(image ? { images: [imageUrl] } : {}),
    },
  };
}
