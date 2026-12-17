import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import CityServicesHub from "@/components/seo-template/CityServicesHub";
import LocationCollision from "@/components/LocationCollision";
import VideoLightbox from "@/components/VideoLightbox";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { LocalBusinessSchema, SpeakableSchema, VideoSchemas } from "@/lib/seo";
import AEOBlock from "@/components/AEOBlock";
import dynamic from "next/dynamic";
const PhotoGallery = dynamic(() => import("@/components/PhotoGallery"), { ssr: false, loading: () => null });
import { getFAQSchema, getBreadcrumbSchema } from "@/lib/schema";
import { faqData } from "@/data/faq-data";
import SchemaScript from "@/components/SchemaScript";
import FAQSection from "@/components/FAQSection";
import Breadcrumb from "@/components/Breadcrumb";
import { getBreadcrumbsFromPathname } from "@/lib/breadcrumbs";
import { getPageMeta } from "@/data/page-metadata";
import FacilityVideoSection from "@/components/FacilityVideoSection";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoTranscript from "@/components/VideoTranscript";
import TestimonialDisclaimer from "@/components/TestimonialDisclaimer";
import LeaveAReviewCTA from "@/components/LeaveAReviewCTA";

const meta = getPageMeta("/locations/scottsdale/");

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.canonical },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: meta.canonical,
    images: [{ url: meta.ogImage ?? "https://desertrecoverycenters.com/images/scottsdale/DRC-DRONE-SCOTTSDALE-08-01-2024-August-01-202400006-2.jpg", alt: meta.title }],
  },
};

const amenities = [
  "Large Pool",
  "Tennis Court",
  "Basketball Court",
  "State-of-the-Art Gym",
  "Massage Room",
  "Scenic Mountain Views",
  "Gourmet Kitchen",
  "Private Rooms",
  "Game Room",
  "Serenity Room",
  "Dining Room",
  "Outdoor Lounge Areas",
];

const gallery = [
  { src: "/images/scottsdale/DRC-FRONT-ENTRANCE-NORTH-SCOTTSDALE-08-01-2024-1210August-01-202400002-2.jpg", alt: "Exterior of Desert Recovery Centers luxury residential rehab facility in Scottsdale Arizona" },
  { src: "/images/scottsdale/DRC-LIVING-ROOMS-NORTH-SCOTTSDALE-08-01-2024-1317August-01-202400007-2.jpg", alt: "Luxury living room at Desert Recovery Centers Scottsdale addiction treatment center" },
  { src: "/images/scottsdale/DRC-GYM-SCOTTSDALE-08-01-2024-August-07-202400003-2.jpg", alt: "State-of-the-art fitness gym at Desert Recovery Centers Scottsdale rehab facility" },
  { src: "/images/scottsdale/DRC-KITCHEN-NORTH-SCOTTSDALE-08-01-2024-1292August-01-202400001-2.jpg", alt: "Gourmet kitchen at Desert Recovery Centers Scottsdale luxury treatment center" },
  { src: "/images/scottsdale/DRC-UPSTAIRS-MASTER-BEDROOM-NORTH-SCOTTSDALE-08-01-2024-0658August-01-202400014-2.jpg", alt: "Private master bedroom at Desert Recovery Centers Scottsdale residential rehab" },
  { src: "/images/scottsdale/DRC-MASSAGE-ROOM-NORTH-SCOTTSDALE-08-01-2024-August-01-202400003-2.jpg", alt: "Massage therapy room at Desert Recovery Centers Scottsdale treatment facility" },
  { src: "/images/scottsdale/DRC-GAME-ROOM-NORTH-SCOTTSDALE-08-01-2024-1388August-01-202400004-2.jpg", alt: "Game and recreation room at Desert Recovery Centers Scottsdale rehab" },
  { src: "/images/scottsdale/DRC-DRONE-SCOTTSDALE-08-01-2024-August-01-202400006-2.jpg", alt: "Aerial drone view of Desert Recovery Centers Scottsdale luxury treatment center in Arizona" },
  { src: "/images/scottsdale/DRC-LDINNING-NORTH-SCOTTSDALE-08-01-2024-1185August-01-202400001-2.jpg", alt: "Dining room at Desert Recovery Centers Scottsdale residential treatment center" },
  { src: "/images/scottsdale/DRC-SERANITY-NORTH-SCOTTSDALE-08-01-2024-August-01-202400001-2.jpg", alt: "Serenity therapy room at Desert Recovery Centers Scottsdale rehab facility" },
  { src: "/images/scottsdale/DRC-OUTSIDE-NORTH-SCOTTSDALE-08-01-2024-1553August-01-202400004-2.jpg", alt: "Outdoor patio and mountain views at Desert Recovery Centers Scottsdale Arizona" },
  { src: "/images/scottsdale/DRC-VHARMONY-ROOM-NORTH-SCOTTSDALE-08-01-2024-0631August-01-202400010-2.jpg", alt: "Harmony therapy room at Desert Recovery Centers Scottsdale treatment center" },
];

export default function ScottsdaleLocationPage() {
  return (
    <>
      <SchemaScript schema={[
        getFAQSchema(faqData["locations/scottsdale"]),
        getBreadcrumbSchema(getBreadcrumbsFromPathname("/locations/scottsdale")),
      ]} />
      <SpeakableSchema url="/locations/scottsdale" cssSelectors={["[data-speakable]"]} />
      <LocalBusinessSchema index={1} />
      <VideoSchemas path="/locations/scottsdale/" />
      <Navigation />
      <Breadcrumb items={getBreadcrumbsFromPathname("/locations/scottsdale")} />
      <PageHero
        eyebrow="Scottsdale, Arizona"
        title="Luxury Rehab and Addiction Treatment in Scottsdale, Arizona"
        description="Residential mental health and addiction treatment nestled in north Scottsdale, where mountain views meet doctoral-level care."
        bgImage="/images/scottsdale/DRC-DRONE-SCOTTSDALE-08-01-2024-0068August-01-202400009-2.jpg"
      />
      {/* Overview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-1">
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mb-6">
              A Recovery Oasis in North Scottsdale
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Our Scottsdale center sits between stunning mountain ranges in one of Arizona&apos;s most beautiful neighborhoods. But what happens inside these walls matters far more than the views outside them. This is where people come to face the hardest challenges of their lives, and where our doctoral-level clinical team helps them do exactly that.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Licensed psychologists, a psychiatrist, and a dedicated nursing staff deliver evidence-based treatment for women in a residential setting designed for comfort, privacy, and deep personal transformation. Every treatment plan is individualized. Every client receives the attention they deserve.
              We also publish{" "}
              <Link
                href="/levels-of-care/residential-treatment/therapy-hours"
                className="text-gold hover:text-gold-dark font-semibold"
              >
                the hours of therapy scheduled in our residential program each week
              </Link>
              .
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              If you or someone you love is ready for help, our Scottsdale facility offers the clinical excellence of a top-tier treatment program in a luxury environment you have to see to believe.
            </p>
            </div>
            <div className="w-full md:w-[380px] md:flex-shrink-0">
              <YouTubeEmbed
                youtubeId="4ur6PUnnnMM"
                title="Inside Our Church Location (Women's Facility) | Dr. An Nguyen"
                caption="Step inside our Church location for women. Mountain views, a sanctuary backyard, and space to heal."
                vertical
              />
              <VideoTranscript youtubeId="4ur6PUnnnMM" title="Inside Our Church Location" />
            </div>
          </div>
        </div>
      </section>

      <FacilityVideoSection
        youtubeId="7qvyphmKNxg"
        title="Desert Recovery Centers Scottsdale Facility Tour"
        videoTitle="Scottsdale Recovery Center Tour"
        location="North Scottsdale, Arizona"
        address="23222 N Church Rd, Scottsdale, AZ 85255"
        phone="(623) 305-0496"
        amenities={["Pool", "Private Suites", "Gym", "Game Room", "Massage Therapy", "Yoga", "SoftWave Therapy", "Outdoor Recreation", "Chiropractic Care"]}
        ctaPhone="6233050496"
      />

      {/* Collision Animation */}
      <section className="py-16 md:py-24 bg-cream overflow-hidden">
        <div className="max-w-container mx-auto px-6">
          <LocationCollision
            leftImage={{
              src: "/images/scottsdale/DRC-LIVING-ROOMS-NORTH-SCOTTSDALE-08-01-2024-0553August-01-202400015-2.jpg",
              alt: "Luxury living area at Desert Recovery Centers Scottsdale addiction treatment center",
            }}
            rightImage={{
              src: "/images/scottsdale/DRC-OUTSIDE-NORTH-SCOTTSDALE-08-02-2024-0830August-02-202400010-2.jpg",
              alt: "Mountain views from outdoor patio at Desert Recovery Centers Scottsdale Arizona",
            }}
          />
        </div>
      </section>

      {/* Facility Info + Video */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
                Our Scottsdale Center
              </span>
              <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-6">
                Contact & Location Details
              </h2>
              <div className="bg-cream rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-forest mb-3">Address</h3>
                <p className="text-gray-600 text-sm">23222 N Church Rd</p>
                <p className="text-gray-600 text-sm">Scottsdale, AZ 85255</p>
                <a href="tel:+16233050496" className="text-gold font-semibold text-xl block mt-3">(623) 305-0496</a>
                <p className="text-gray-500 text-xs mt-2">Admissions available 24/7</p>
              </div>
              <div className="mb-6">
                <h3 className="font-display text-xl text-forest font-semibold mb-4">Programs</h3>
                <div className="flex flex-wrap gap-3">
                  {["Residential Treatment"].map((p) => (
                    <span key={p} className="text-sm bg-sage/10 text-sage font-medium px-4 py-2 rounded-full">{p}</span>
                  ))}
                </div>
                <p className="text-gray-500 text-xs mt-3">PHP, IOP, and OP available via step-down at our Phoenix outpatient center.</p>
              </div>
              <div>
                <h3 className="font-display text-xl text-forest font-semibold mb-4">Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl text-forest font-semibold mb-4">Take a Virtual Tour</h3>
              <VideoLightbox videoId="7qvyphmKNxg">
                <div className="relative aspect-video rounded-xl overflow-hidden shadow-xl">
                  <Image
                    src="/images/scottsdale/DRC-FRONT-ENTRANCE-NORTH-SCOTTSDALE-08-01-2024-1210August-01-202400002-2.jpg"
                    alt="Virtual tour preview of Desert Recovery Centers luxury rehab facility in Scottsdale Arizona"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </VideoLightbox>
              <p className="text-gray-500 text-xs mt-3 text-center">
                Click to watch a video tour of our Scottsdale facility
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Stories */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-100">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
                Client Stories
              </span>
              <div className="w-[60px] h-0.5 bg-gold mx-auto mt-4 mb-4" />
              <h2 className="font-display text-3xl md:text-4xl text-forest font-semibold">
                Recovery Stories from Our Scottsdale Clients
              </h2>
            </div>
            <h3 className="font-display text-xl text-forest font-semibold mb-4">
              Mandy&apos;s Story: Hope After Bipolar and Alcohol Addiction
            </h3>
            <div className="mb-16">
              <YouTubeEmbed
                youtubeId="ANqsMXkAeGQ"
                title="Mandy's Story: Hope After Bipolar and Alcohol Addiction | Desert Recovery Centers"
                caption="Twelve-step recovery never reached the root for Mandy. Here is how mental-health-based care changed that."
                belowVideo={<TestimonialDisclaimer />}
              />
              <VideoTranscript youtubeId="ANqsMXkAeGQ" title="Mandy's Story" />
            </div>
            <h3 className="font-display text-xl text-forest font-semibold mb-4">
              Daleny&apos;s Story: From Hopeless to a Future
            </h3>
            <div>
              <YouTubeEmbed
                youtubeId="yW910OrE-1k"
                title="Daleny's Story: From Hopeless to a Future | Desert Recovery Centers"
                caption="She could not picture a month ahead. This is Daleny's story, from hopeless to a future."
                belowVideo={<TestimonialDisclaimer />}
              />
              <VideoTranscript youtubeId="yW910OrE-1k" title="Daleny's Story" />
            </div>
          </div>
        </div>
      </section>

      {/* What We Treat */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-1">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              What We Treat
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              Addiction and Mental Health Treatment at DRC Scottsdale
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our Scottsdale clinical team treats the full spectrum of addiction and mental health conditions, with a specialization in dual diagnosis, treating co-occurring conditions simultaneously for lasting recovery. For clients who need it, care begins with{" "}
              <Link href="/levels-of-care/detox" className="text-gold font-semibold hover:underline">coordinated medical detox</Link>{" "}
              through our trusted partner facilities before residential treatment at our Scottsdale center.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {[
                { label: "Anxiety Disorders", href: "/mental-health/anxiety-treatment" },
                { label: "Depression", href: "/mental-health/depression-treatment" },
                { label: "PTSD & Trauma", href: "/mental-health/ptsd-treatment" },
                { label: "Bipolar Disorder", href: "/mental-health/bipolar-disorder-treatment" },
                { label: "OCD", href: "/mental-health/ocd-treatment" },
                { label: "Personality Disorders", href: "/mental-health/personality-disorder-treatment" },
                { label: "Alcohol Addiction", href: "/addiction/alcoholism-treatment" },
                { label: "Opioid & Fentanyl Addiction", href: "/addiction/fentanyl-addiction-treatment" },
                { label: "Cocaine Addiction", href: "/addiction/cocaine-addiction-treatment" },
                { label: "Meth Addiction", href: "/addiction/meth-addiction-treatment" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 bg-white rounded-lg p-4 hover:border-gold/30 border border-transparent transition-colors"
                >
                  <span className="w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                  <span className="text-forest text-sm font-medium">{item.label}</span>
                </Link>
              ))}
            </div>
            <p className="text-gray-500 text-xs leading-relaxed">
              Coverage varies by plan. Contact us to verify your benefits.
            </p>
            </div>
            <div className="w-full md:w-[380px] md:flex-shrink-0">
              <YouTubeEmbed
                youtubeId="08UV2dP0qZo"
                title="About Our Church Location (Women's Mental Health Facility) | Desert Recovery Centers"
                caption="Why is our Church location women-only? Gender-specific care removes barriers so women can open up and heal."
                vertical
              />
              <VideoTranscript youtubeId="08UV2dP0qZo" title="About Our Church Location" />
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Approach */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Our Approach
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              Evidence-Based Care in a Luxury Setting
            </h2>
            <div className="space-y-6">
              {[
                {
                  title: "Doctoral-Level Clinical Team",
                  desc: "Your treatment is led by licensed clinical psychologists and overseen by a psychiatrist. This isn't a counselor-driven program, it's the highest standard of clinical care available in residential treatment.",
                },
                {
                  title: "Individualized Treatment Plans",
                  desc: "No two clients are alike. Your treatment plan is designed specifically around your diagnosis, history, goals, and strengths, and adjusted continuously as you progress.",
                },
                {
                  title: "Evidence-Based Therapies",
                  desc: "CBT, DBT, EMDR, trauma-focused therapy, motivational interviewing, and medication management, delivered by specialists trained in each modality.",
                },
                {
                  title: "Holistic Wellness Programming",
                  desc: "Yoga, mindfulness meditation, art therapy, nutritional counseling, fitness programming, and nature-based activities that heal the whole person, not just the diagnosis.",
                },
                {
                  title: "Gender-Specific Group Therapy",
                  desc: "Our Scottsdale location offers gender-specific group therapy, creating a safe space for clients to explore sensitive topics with peers who share similar experiences.",
                },
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-gold/40 pl-6">
                  <h3 className="font-display text-lg text-forest font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services hub sits after "Our Approach" so the facility's own
          content leads the page. */}
      <CityServicesHub citySlug="scottsdale" />

      <PhotoGallery photos={gallery} title="Scottsdale Facility Gallery" />

      <LeaveAReviewCTA
        reviewUrl="https://g.page/r/CdgLDdktUjLMEBM/review"
        supportingCopy="Share your experience with our Scottsdale facility on Google."
        showQr={true}
      />

      <AEOBlock entries={[
        {
          question: "Is there a Desert Recovery Centers in Scottsdale?",
          answer: "Yes, Desert Recovery Centers has a facility located at 23222 N Church Rd in north Scottsdale, AZ 85255. Desert Recovery Centers is a Joint Commission accredited luxury treatment provider in Arizona. The Scottsdale location is a women's residential treatment center surrounded by stunning mountain views. PHP and IOP programs are offered at our outpatient center in Phoenix at 4160 N. 108th Ave.",
        },
        {
          question: "What addiction treatment is available in Scottsdale, Arizona?",
          answer: "Desert Recovery Centers offers addiction and mental health treatment in Scottsdale. As a Joint Commission accredited luxury treatment center in Arizona, we provide evidence-based dual diagnosis treatment using CBT, DBT, EMDR, gender-specific group therapy, and holistic therapies, delivered by licensed psychologists and a psychiatrist.",
        },
        {
          question: "Does Desert Recovery Centers accept insurance for Scottsdale residents?",
          answer: "For commercial insurance, Desert Recovery Centers works on an out-of-network basis with major plans including Aetna, Blue Cross Blue Shield, Cigna, and UnitedHealthcare. Many out-of-network plans provide significant coverage for our level of care. We are also in-network with TRICARE through TriWest for residential treatment at this location, and for PHP and IOP at our Phoenix location, and offer cash-pay options. Our admissions team verifies your benefits at no cost. Call (623) 305-0496 for a free insurance check.",
        },
      ]} />
      <FAQSection faqs={faqData["locations/scottsdale"]} />
      <CTASection />
      <Footer />
    </>
  );
}
