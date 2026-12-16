import ServicePage from "../../components/ServicePage";
import { pmaasMeta, pmaasPage } from "../../lib/pages/pmaas";
import schema from "../../lib/schema/project-management-as-a-service.json";

export const metadata = pmaasMeta;

export default function ProjectManagementPage() {
  return <ServicePage page={pmaasPage} schema={schema} />;
}
