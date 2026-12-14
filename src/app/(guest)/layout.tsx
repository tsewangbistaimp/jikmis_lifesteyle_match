import { SiteHeader } from "@/components/SiteHeader";

export default function GuestLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container row-between">
          <span>Jikmis Apartment · Boudha, Kathmandu</span>
          <span>Map data © OpenStreetMap contributors</span>
        </div>
      </footer>
    </>
  );
}
