"use client";

import { InvitationData } from "@/types/invitation";
import { StdTemplate1 } from "@/components/templates/standard/StdTemplate1";
import { StdTemplate2 } from "@/components/templates/standard/StdTemplate2";
import { StdTemplate3 } from "@/components/templates/standard/StdTemplate3";
import { PrmTemplate1 } from "@/components/templates/premium/PrmTemplate1";
import { PrmTemplate2 } from "@/components/templates/premium/PrmTemplate2";
import { PrmTemplate3 } from "@/components/templates/premium/PrmTemplate3";
import { VipTemplate1 } from "@/components/templates/vip/VipTemplate1";
import { VipTemplate2 } from "@/components/templates/vip/VipTemplate2";
import { VipTemplate3 } from "@/components/templates/vip/VipTemplate3";

interface TemplateRendererProps {
  data: InvitationData;
  isPreview?: boolean;
}

export function TemplateRenderer({
  data,
  isPreview = false,
}: TemplateRendererProps) {
  const props = { data, isPreview };

  switch (data.template_id) {
    case "std_1":
      return <StdTemplate1 {...props} />;
    case "std_2":
      return <StdTemplate2 {...props} />;
    case "std_3":
      return <StdTemplate3 {...props} />;
    case "prm_1":
      return <PrmTemplate1 {...props} />;
    case "prm_2":
      return <PrmTemplate2 {...props} />;
    case "prm_3":
      return <PrmTemplate3 {...props} />;
    case "vip_1":
      return <VipTemplate1 {...props} />;
    case "vip_2":
      return <VipTemplate2 {...props} />;
    case "vip_3":
      return <VipTemplate3 {...props} />;
    default:
      return <StdTemplate1 {...props} />;
  }
}
