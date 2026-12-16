import ServicePage from "../../components/ServicePage";
import { managedMeta, managedPage } from "../../lib/pages/managed";
import schema from "../../lib/schema/managed-it-operations.json";

export const metadata = managedMeta;

export default function ManagedItOperationsPage() {
  return <ServicePage page={managedPage} schema={schema} />;
}
