import { RootDocument, rootMetadata } from "@/components/root-document";

export const metadata = rootMetadata("en");

export default function Layout({ children }: LayoutProps<"/">) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
