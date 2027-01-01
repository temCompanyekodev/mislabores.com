import { ClientManagement } from "@/components/client-management";
export default async function Page({params}: {params: Promise<{slug:string}>}) {
  const {slug} = await params;
  return <ClientManagement slug={slug}/>;
}
