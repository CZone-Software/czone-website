import ServicePage from "../../components/ServicePage";
import { staffingMeta, staffingPage } from "../../lib/pages/staffing";
import schema from "../../lib/schema/it-staffing-services.json";

export const metadata = staffingMeta;

export default function ItStaffingServicesPage() {
  return <ServicePage page={staffingPage} schema={schema} />;
}
