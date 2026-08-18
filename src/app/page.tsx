import { Suspense } from "react";
import { NewsSearchApp } from "@/components/NewsSearchApp/NewsSearchApp";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={null}>
        <NewsSearchApp />
      </Suspense>
      <SiteFooter />
    </>
  );
}
