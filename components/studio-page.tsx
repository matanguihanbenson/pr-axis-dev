import { AppShell } from "@astryxdesign/core/AppShell";
import { VStack } from "@astryxdesign/core/Stack";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StoryPlayback } from "@/components/story-playback";
import { StructuredData } from "@/components/structured-data";
import { SurfaceLight } from "@/components/surface-light";
import { organization } from "@/lib/site";

export function StudioPage({
  children,
  items,
}: {
  children: ReactNode;
  items: object[];
}) {
  return (
    <>
      <StructuredData items={[organization, ...items]} />
      <a href="#top" className="action primary skip">
        Skip to content
      </a>
      <SiteHeader />
      <AppShell variant="surface" height="auto" contentPadding={6}>
        <VStack gap={10} className="home service-page">
          {children}
        </VStack>
      </AppShell>
      <SiteFooter />
      <StoryPlayback />
      <SurfaceLight />
    </>
  );
}
