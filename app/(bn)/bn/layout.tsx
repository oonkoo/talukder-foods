import { RootDocument, rootMetadata } from "@/components/root-document";

export const metadata = rootMetadata("bn");

export default function Layout({ children }: LayoutProps<"/bn">) {
  return <RootDocument lang="bn">{children}</RootDocument>;
}
