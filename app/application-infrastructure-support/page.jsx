import ServicePage from "../../components/ServicePage";
import { appSupportMeta, appSupportPage } from "../../lib/pages/app-support";
import schema from "../../lib/schema/application-infrastructure-support.json";

export const metadata = appSupportMeta;

export default function ApplicationInfrastructureSupportPage() {
  return <ServicePage page={appSupportPage} schema={schema} />;
}
