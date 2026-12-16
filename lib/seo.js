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
  const imageUrl = path === "/" ? `${SITE}/og/home.png` : `${SITE}/og${path}.png`;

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
      ...(image ? { images: [{ url: imageUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle || ogTitle,
      description: twitterDescription || ogDescription,
    },
  };
}
