import ServicePage from "../../components/ServicePage";
import { backOfficeMeta, backOfficePage } from "../../lib/pages/back-office";
import schema from "../../lib/schema/back-office-services.json";

export const metadata = backOfficeMeta;

export default function BackOfficeServicesPage() {
  return <ServicePage page={backOfficePage} schema={schema} />;
}
