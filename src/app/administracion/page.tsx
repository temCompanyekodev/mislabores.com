import { CommunityAdmin } from "@/components/community-admin";
import { PlatformSettings } from "@/components/platform-settings";
import { Container } from "@/components/layout/container";
import { ClientManagement } from "@/components/client-management";
export default function Page() { return <><ClientManagement/><Container className="pb-12"><PlatformSettings/><CommunityAdmin/></Container></>; }
