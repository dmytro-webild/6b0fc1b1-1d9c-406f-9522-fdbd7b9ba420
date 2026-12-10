import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Sparkles } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="Advanced Cleaning of Texas"
          logoIcon={Sparkles}
          navItems={[
            {
              name: "Home",
              href: "#hero"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Call for a Quote",
            href: "tel:830) 385-8277"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="Advanced Cleaning of Texas"
          brandIcon={Sparkles}
          description="Top-rated house and office cleaning services across the Austin area. Call (830) 385-8277 today for a free cleaning quote."
          columns={[
            {
              title: "Navigation",
              items: [
                {
                  label: "Cleaning Services",
                  href: "#services"
                },
                {
                  label: "Common Questions",
                  href: "#faq"
                },
                {
                  label: "Customer Reviews",
                  href: "#testimonial"
                },
                {
                  label: "Request Quote",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "(830) 385-8277",
                  href: "tel:830) 385-8277"
                },
                {
                  label: "info@advancedcleaningtx.com",
                  href: "mailto:info@advancedcleaningtx.com"
                },
                {
                  label: "Austin, TX",
                  href: "#contact"
                },
                {
                  label: "Call for Quote",
                  href: "tel:830) 385-8277"
                }
              ]
            },
            {
              title: "Austin Area",
              items: [
                {
                  label: "Residential Cleaning",
                  href: "#services"
                },
                {
                  label: "Commercial Cleaning",
                  href: "#services"
                },
                {
                  label: "5.0 Stars on Google",
                  href: "#hero"
                }
              ]
            }
          ]}
          copyright="© 2026 Advanced Cleaning of Texas. All rights reserved."
        />
      </footer>
    </div>
  );
}
