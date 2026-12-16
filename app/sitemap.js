const BASE = "https://www.czonesoftware.com";

const paths = [
  "/",
  "/it-staffing-services",
  "/managed-it-operations",
  "/application-infrastructure-support",
  "/project-management-as-a-service",
  "/back-office-services",
  "/web-services",
  "/about",
  "/contact",
  "/zoho",
];

export default function sitemap() {
  return paths.map((path) => ({
    url: path === "/" ? `${BASE}/` : `${BASE}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
