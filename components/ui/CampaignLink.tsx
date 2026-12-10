"use client";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { campaignHref } from "@/lib/campaign";
export default function CampaignLink(props: ComponentProps<typeof NextLink>) {
  const router = useRouter();
  // Keep background route downloads from competing with the page being opened.
  return <NextLink prefetch={false} {...props} onClick={event => {
    props.onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target === "_blank" || typeof props.href !== "string")
      return;
    const href = campaignHref(props.href, window.location.search);
    if (href !== props.href) {
      event.preventDefault();
      router.push(href);
    }
  }} />;
}
