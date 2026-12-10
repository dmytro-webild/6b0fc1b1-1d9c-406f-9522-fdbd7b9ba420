import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Briefcase, Building2, Droplets, Home, ShieldCheck, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="Advanced Cleaning of Texas"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "Trusted",
            text: "5.0 stars from 20 Google reviews",
            href: "#testimonial"
          }}
          title="Come home to a clean space."
          description="House and office cleaning in the Austin area."
          primaryButton={{
            text: "Call for a Quote",
            href: "tel:830) 385-8277"
          }}
          secondaryButton={{
            text: "See services",
            href: "#services"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/kitchen-sink-cabinets-with-lighting-modern-interior-bright-minimalist-kitchen-design_169016-71900.jpg",
              imageAlt: "modern kitchen sink and cabinets"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/workplace-with-laptop-cleaning-products-flat-lay_169016-23526.jpg",
              imageAlt: "cleaning supplies on blue desk"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/open-kitchen-drawers-with-wooden-interior-storage-organization-premium-kitchen_169016-72428.jpg",
              imageAlt: "open wooden kitchen drawers"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/person-taking-care-office-cleaning_23-2149374386.jpg",
              imageAlt: "cleaning supplies on office desk"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-kitchen-interior-with-lighting-control-knobs-white-cabinet_169016-72739.jpg",
              imageAlt: "modern kitchen cabinet knobs"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349273.jpg",
              imageAlt: "Neon robot vacuum cleaner"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/chrome-kitchen-sink_123827-19436.jpg",
              imageAlt: "Chrome kitchen sink"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-girl-with-smartphone-sits-home-does-homework-watches-smth-mobile-phone-app_1258-199920.jpg",
              imageAlt: "Beautiful girl with smartphone sits at home does homework watches smth on mobile phone app"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Spotless standards"
          title="Thorough care for"
          titleMuted="every corner in Austin."
          items={[
            {
              icon: Sparkles,
              title: "Kitchen surface care",
              description: "Wiped countertops, polished sinks, and pristine cabinet exteriors for a immaculate cooking space.",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-kitchen-faucet-white-countertop-elegant-modern-kitchen-design_169016-72742.jpg",
              imageAlt: "Stylish kitchen faucet on a white countertop elegant modern kitchen design"
            },
            {
              icon: Home,
              title: "Living room detailing",
              description: "Dusting, tidy surfaces, and clean furniture framing for a welcoming home environment.",
              imageSrc: "https://img.b2bpic.net/free-photo/table-set-dinning-table_1339-6434.jpg",
              imageAlt: "table set on dinning table"
            },
            {
              icon: Building2,
              title: "Workplace desk refresh",
              description: "Clean office desks, organized work areas, and dust-free communal office environments.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-cleaning-tools_23-2150552228.jpg",
              imageAlt: "Still life of cleaning tools"
            },
            {
              icon: Droplets,
              title: "Bathroom sanitation focus",
              description: "Deep scrubbing for mirrors, fixtures, tiles, and basins to ensure pure freshness.",
              imageSrc: "https://img.b2bpic.net/free-photo/kitchen-symmetry-metal-cutlery-minimalist-storage_169016-68870.jpg",
              imageAlt: "Kitchen symmetry metal cutlery minimalist storage"
            },
            {
              icon: ShieldCheck,
              title: "Orderly cabinet organization",
              description: "Tidy storage spaces, organized drawer interiors, and clean shelf surfaces everywhere.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-with-wooden-box-paint-materiales_23-2148013053.jpg",
              imageAlt: "Woman with wooden box of paint materiales"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="Our Services"
          title="What kind of clean"
          titleMuted="do you need?"
          items={[
            {
              title: "Standard Cleaning",
              description: "General maintenance for a tidy home.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-office-cleaning-process_23-2149343041.jpg",
              imageAlt: "cleaning supplies on office desk",
              button: {
                text: "Call for Quote",
                href: "#contact"
              }
            },
            {
              title: "Deep Cleaning",
              description: "Thorough scrubbing for neglected areas.",
              imageSrc: "https://img.b2bpic.net/free-photo/waitress-wiping-table-with-napkin-caf_23-2147874509.jpg",
              imageAlt: "woman cleaning wooden table",
              button: {
                text: "Call for Quote",
                href: "#contact"
              }
            },
            {
              title: "Move-In & Move-Out",
              description: "Complete service for a fresh start in your new home.",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-contemporary-empty-room_1048-17109.jpg",
              imageAlt: "3D Contemporary Empty Room",
              button: {
                text: "Call for Quote",
                href: "#contact"
              }
            },
            {
              title: "Office & Workplace",
              description: "Reliable cleaning for productive and sanitized commercial spaces.",
              imageSrc: "https://img.b2bpic.net/free-photo/office-employee-workspace-with-laptop-table_23-2148180707.jpg",
              imageAlt: "Office employee workspace with laptop on table",
              button: {
                text: "Call for Quote",
                href: "#contact"
              }
            },
            {
              title: "General Housekeeping",
              description: "Routine upkeep and organization for everyday comfort.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-kitchen-interior-with-blue-cabinets-workspace-with-copper-tap-black-sink_169016-72296.jpg",
              imageAlt: "Modern kitchen interior with blue cabinets workspace with copper tap and black sink",
              button: {
                text: "Call for Quote",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="Service Quotes"
          title="Tailored cleaning for"
          titleMuted="every Austin property."
          primaryButton={{
            text: "Call for Quote",
            href: "tel:830) 385-8277"
          }}
          items={[
            {
              title: "Home Cleaning",
              price: "By Quote",
              unit: "per visit",
              description: "Routine or detailed house cleaning tailored to your specific home in Austin.",
              features: [
                "Dusting and surface wiping",
                "Kitchen and bathroom cleaning",
                "Floor vacuuming and mopping",
                "Trash removal and freshening"
              ]
            },
            {
              title: "Office Cleaning",
              price: "By Quote",
              unit: "per service",
              description: "Professional workspace sanitation to maintain a clean environment for your team.",
              features: [
                "Desk and surface wiping",
                "Restroom sanitation care",
                "Floor care and vacuuming",
                "Trash emptying and relining"
              ]
            },
            {
              title: "Move Cleaning",
              price: "By Quote",
              unit: "per project",
              description: "Thorough move-in or move-out cleaning for a seamless property transition.",
              features: [
                "Cabinet and drawer cleaning",
                "Baseboard and trim detail",
                "Appliance surface wiping",
                "Deep bathroom sanitation"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Trusted in Austin"
          title="Clean spaces for"
          titleMuted="Austin homes & offices."
          secondaryButton={{
            text: "Call for a Quote",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "Our kitchen counters and wooden floors look spotless after every visit. Coming home to a clean space makes all the difference.",
              name: "Jordan Turner",
              role: "Austin Homeowner",
              company: "Austin Home",
              icon: Home
            },
            {
              quote: "Our workplace desks and common areas are thoroughly cleaned every week. The team is consistent, reliable, and prompt.",
              name: "Grace Brooks",
              role: "Office Manager",
              company: "Austin Office",
              icon: Building2
            },
            {
              quote: "They handled our move-out cleaning efficiently, leaving every cabinet and floor fresh for the next occupants.",
              name: "Caleb Coleman",
              role: "Downtown Resident",
              company: "Residential",
              icon: Sparkles
            },
            {
              quote: "Keeping our office spotless for client meetings is essential. Advanced Cleaning of Texas always delivers detailed work.",
              name: "Priya Reid",
              role: "Local Business Owner",
              company: "Austin Business",
              icon: Briefcase
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqCardGrid" data-webild-section-id="FaqCardGrid-1" data-section="faq">
        <FaqCardGrid
          tag="FAQ"
          title="Before you call,"
          titleMuted="quick answers."
          items={[
            {
              title: "What areas do you serve?",
              description: "We clean homes and commercial offices throughout the greater Austin area."
            },
            {
              title: "How do I get a cleaning quote?",
              description: "Call us at (830) 385-8277 to share what needs cleaning and get your quote."
            },
            {
              title: "What spaces do you clean?",
              description: "We handle residential homes, offices, move-in or move-out cleans, and general housekeeping."
            },
            {
              title: "Do I need to provide cleaning supplies?",
              description: "Our team brings all necessary professional equipment and supplies to every job."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Tell us what"
          titleMuted="needs cleaning today."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            company: "Property type",
            message: "What needs cleaning?"
          }}
          placeholders={{
            firstName: "First name",
            lastName: "Last name",
            email: "info@advancedcleaningtx.com",
            company: "House or office",
            message: "Describe your home or office cleaning needs."
          }}
          primaryButton={{
            text: "Request a Quote"
          }}
          note="Or call (830) 385-8277 directly for an immediate free cleaning quote."
          successText="Thank you. We will call you shortly to discuss your cleaning quote."
          imageSrc="https://img.b2bpic.net/free-photo/modern-matte-black-kitchen-faucet-sink-stylish-dark-interior-with-fresh-herbs_169016-72162.jpg"
          imageAlt="Modern matte black kitchen faucet and sink stylish dark interior with fresh herbs"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
