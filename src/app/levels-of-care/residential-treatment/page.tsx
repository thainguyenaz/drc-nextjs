import { Metadata } from "next";
import dynamic from "next/dynamic";
import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import { getFAQSchema, getBreadcrumbSchema } from "@/lib/schema";
import { MedicalWebPageSchema, VideoSchemas } from "@/lib/seo";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoTranscript from "@/components/VideoTranscript";
import SchemaScript from "@/components/SchemaScript";
import Breadcrumb from "@/components/Breadcrumb";
import { getBreadcrumbsFromPathname } from "@/lib/breadcrumbs";
import Link from "next/link";
import type { Reviewer } from "@/lib/seo";

/** Content refresh date. Shown on the page and emitted as dateModified. */
const UPDATED = "2026-12-17";
const UPDATED_LABEL = "December 17, 2026";

/**
 * Clinical review record. Leave null until a named clinician has reviewed
 * this version of the page; the byline and schema reviewedBy follow it.
 * Example: { reviewer: "nguyen", line: "Clinically reviewed by Dr. An Nguyen, PsyD, Clinical Director", date: "YYYY-MM-DD" }
 */
const REVIEW: { reviewer: Exclude<Reviewer, "none">; line: string; date: string } | null = null;

const ConditionFAQ = dynamic(() => import("@/components/ConditionFAQ"));
const AEOBlock = dynamic(() => import("@/components/AEOBlock"));
const RelatedPages = dynamic(() => import("@/components/RelatedPages"));
const CTASection = dynamic(() => import("@/components/CTASection"));
const Footer = dynamic(() => import("@/components/Footer"));

export const metadata: Metadata = {
  title:
    "Inpatient Rehab Near Phoenix, AZ: Residential Treatment | Desert Recovery Centers",
  description:
    "Residential (inpatient) addiction and mental health treatment near Phoenix: men in Glendale, women in Scottsdale, 10 clients max per home. Joint Commission accredited.",
  alternates: {
    canonical:
      "https://desertrecoverycenters.com/levels-of-care/residential-treatment",
  },
  openGraph: {
    title:
      "Inpatient Rehab Near Phoenix, AZ: Residential Treatment | Desert Recovery Centers",
    description:
      "Residential (inpatient) addiction and mental health treatment near Phoenix: men in Glendale, women in Scottsdale, 10 clients max per home. Joint Commission accredited.",
    url: "https://desertrecoverycenters.com/levels-of-care/residential-treatment",
    images: [
      {
        url: "https://desertrecoverycenters.com/images/scottsdale/DRC-DRONE-SCOTTSDALE-08-01-2024-August-01-202400006-2.jpg",
        alt: "Inpatient Rehab Near Phoenix, AZ: Residential Treatment | Desert Recovery Centers",
      },
    ],
  },
};

const faqs = [
  {
    q: "Is residential treatment the same as inpatient rehab?",
    a: "Yes, in everyday use. Both mean you live at the treatment facility full-time while receiving care. Clinicians sometimes reserve the word inpatient for hospital-based care, but when people search for inpatient rehab they usually mean residential treatment like the programs at Desert Recovery Centers.",
  },
  {
    q: "Where is residential treatment near Phoenix?",
    a: "Desert Recovery Centers has two residential homes in the Phoenix metro: men's residential at 8105 W Frier Dr in Glendale and women's residential at 23222 N Church Rd in Scottsdale. Each has a maximum of 10 clients. Day and evening programs (PHP and IOP) are at 4160 N 108th Ave in Phoenix.",
  },
  {
    q: "What is residential addiction treatment?",
    a: "Residential addiction treatment, also called inpatient rehab, is a structured program where you live at the treatment facility full-time while receiving intensive therapeutic care. At Desert Recovery Centers, residential treatment includes individual therapy, group counseling, psychiatric services, medication management, experiential therapies, and holistic wellness programming. The 24-hour structure removes you from the triggers and stressors of daily life so you can focus entirely on recovery.",
  },
  {
    q: "How long is inpatient rehab?",
    a: "Residential treatment at Desert Recovery Centers typically ranges from 30 to 90 days depending on the severity of addiction, the presence of co-occurring mental health conditions, your response to treatment, and your clinical team's recommendations. Some clients benefit from extended stays when clinically appropriate. Your treatment length is not predetermined — it is continuously assessed and adjusted based on your individual progress and needs.",
  },
  {
    q: "What is included in residential treatment?",
    a: "Residential treatment at DRC includes a comprehensive set of services: individual therapy with licensed clinicians, process and psychoeducational group sessions, psychiatric evaluation and medication management, evidence-based modalities like CBT, DBT, EMDR, and motivational interviewing, experiential therapies such as art therapy and equine-assisted therapy, holistic programming including yoga, fitness, and mindfulness, chef-prepared meals, and aftercare planning. All of this takes place in our luxury Arizona facilities with a maximum of 10 clients per location.",
  },
  {
    q: "Does insurance cover residential rehab in Arizona?",
    a: "Most major insurance plans provide coverage for residential addiction treatment in Arizona, including Aetna, Cigna, Blue Cross Blue Shield, UnitedHealthcare, and many others. Coverage levels and out-of-pocket costs vary by plan. Note: Desert Recovery Centers works with these commercial carriers on an out-of-network basis; we are in-network with TRICARE through TriWest for residential treatment, PHP and IOP at all Desert Recovery Centers locations, and offer cash-pay options. Our admissions team will verify your specific benefits and explain your coverage before treatment begins. Call (623) 305-0496 for a free, confidential insurance verification.",
  },
  {
    q: "How is DRC different from other rehabs?",
    a: "Desert Recovery Centers distinguishes itself through a combination of clinical quality and intimate scale. With a maximum of 10 beds per facility, every client receives deeply individualized attention from doctoral-level clinicians. We hold Joint Commission Gold Seal accreditation, the highest standard in behavioral healthcare. Our luxury Arizona facilities offer resort-level amenities in a clinical setting. And our integrated dual diagnosis approach means that addiction and co-occurring mental health conditions are treated simultaneously by the same team, not siloed into separate programs.",
  },
];

const faqSchemaItems = faqs.map((f) => ({
  question: f.q,
  answer: f.a,
}));

export default function ResidentialTreatmentPage() {
  return (
    <>
      <SchemaScript
        schema={[
          getFAQSchema(faqSchemaItems),
          getBreadcrumbSchema(
            getBreadcrumbsFromPathname(
              "/levels-of-care/residential-treatment"
            )
          ),
        ]}
      />
      <MedicalWebPageSchema
        url="/levels-of-care/residential-treatment"
        name="Inpatient Rehab Near Phoenix, AZ: Residential Treatment | Desert Recovery Centers"
        dateModified={UPDATED}
        reviewer={REVIEW ? REVIEW.reviewer : "none"}
        about={{
          "@type": "MedicalTherapy",
          name: "Residential Addiction Treatment",
          description:
            "Full-time inpatient addiction and mental health treatment with 24/7 clinical support in a luxury residential setting.",
        }}
      />
      <VideoSchemas path="/levels-of-care/residential-treatment/" />
      <Navigation />
      <Breadcrumb
        items={getBreadcrumbsFromPathname(
          "/levels-of-care/residential-treatment"
        )}
      />
      <PageHero
        eyebrow="Levels of Care"
        title="Inpatient and Residential Rehab Near Phoenix, Arizona"
        description="Immersive, individualized treatment in luxury Arizona facilities. Maximum 10 clients per location for truly personalized care."
        bgImage="/images/general/DRC-ADDICTION.jpg"
      />

      {/* Medical Review */}
      <div className="bg-cream border-b border-gold/20">
        <div className="max-w-container mx-auto px-6 py-3 text-center">
          <p className="text-xs text-sage font-body tracking-wide">
            Updated {UPDATED_LABEL}
            {REVIEW ? ` · ${REVIEW.line}` : ""}
          </p>
        </div>
      </div>

      {/* Short answer */}
      <section className="pt-12 md:pt-16 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto bg-cream rounded-xl border border-gold/20 p-6 md:p-8">
            <h2 className="font-display text-xl md:text-2xl text-forest font-semibold mb-4">
              Residential Treatment Near Phoenix at a Glance
            </h2>
            <ul className="space-y-2 text-gray-700 leading-relaxed list-disc pl-5">
              <li>
                <strong>Two homes in the Phoenix metro:</strong> men&apos;s residential in{" "}
                <Link href="/locations/glendale" className="text-gold font-semibold hover:underline">Glendale</Link>{" "}
                (West Valley) and women&apos;s residential in{" "}
                <Link href="/locations/scottsdale" className="text-gold font-semibold hover:underline">North Scottsdale</Link>.
              </li>
              <li><strong>10 clients maximum</strong> per home, with 24/7 clinical support.</li>
              <li><strong>Typical stay:</strong> 30 to 90 days, set by clinical progress rather than a fixed calendar.</li>
              <li><strong>Treats</strong> addiction, mental health conditions, and both together (dual diagnosis).</li>
              <li>
                <strong>Insurance:</strong> out-of-network with most commercial plans; in-network with TRICARE through TriWest for residential treatment, PHP and IOP at all Desert Recovery Centers locations; cash-pay available.{" "}
                <Link href="/insurance" className="text-gold font-semibold hover:underline">Verify your benefits</Link>.
              </li>
              <li><strong>Accredited</strong> by The Joint Commission.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mb-6">
              What Is Residential Treatment?
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Residential treatment is the most immersive level of
              addiction and mental health care available outside of a
              hospital setting. You live at the facility full-time,
              participating in a structured daily schedule of therapy,
              groups, wellness activities, and clinical programming. The
              24-hour environment removes you from the people, places, and
              patterns that fuel substance use, giving you the space and
              support to focus entirely on your recovery.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              At Desert Recovery Centers, residential treatment is not
              a one-size-fits-all program. We limit each of our Arizona
              facilities to a maximum of 10 clients at any given time.
              This intentionally small census means your clinical team
              knows you — your history, your triggers, your goals, and
              the specific conditions that brought you into treatment.
              Every therapy session, group, and wellness activity is
              designed to meet you where you are.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Whether you are stepping down from{" "}
              <Link
                href="/levels-of-care/detox"
                className="text-gold hover:text-gold-dark font-semibold"
              >
                medical detox
              </Link>{" "}
              or entering treatment for the first time, our residential
              program provides the structure, clinical depth, and personal
              attention that early recovery demands.
            </p>
          </div>
        </div>
      </section>

      {/* 10-Bed Model */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Our Model
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              The 10-Bed Maximum Advantage
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Most residential treatment centers house 30, 50, or even 100
              clients at a time. At that scale, individualized care
              becomes a marketing claim rather than a clinical reality.
              Desert Recovery Centers operates differently. By capping
              each facility at 10 beds, we create an environment where
              personalized attention is not just possible — it is
              unavoidable.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              The practical impact of our small-group model is significant.
              Your therapist carries a smaller caseload, which means more
              time in session and more thoughtful treatment planning. Your
              psychiatrist sees you regularly, not just once at intake.
              Group sessions are intimate enough for real vulnerability and
              connection. And our clinical team can identify changes in
              your mood, behavior, or engagement quickly — adjusting your
              treatment in real time rather than waiting for a scheduled
              review.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              We operate luxury facilities in both{" "}
              <Link
                href="/locations/glendale"
                className="text-gold hover:text-gold-dark font-semibold"
              >
                Glendale
              </Link>{" "}
              and{" "}
              <Link
                href="/locations/scottsdale"
                className="text-gold hover:text-gold-dark font-semibold"
              >
                Scottsdale
              </Link>
              , each maintaining this 10-bed standard. Glendale serves men
              and Scottsdale serves women.
            </p>
          </div>
        </div>
      </section>

      {/* Phoenix-area locations */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Locations
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-6">
              Where Is Residential Treatment Near Phoenix?
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Desert Recovery Centers runs two residential homes in the Phoenix metro area. Each is separated by gender and keeps the same 10-client limit.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-cream rounded-xl p-6 border border-gray-100">
                <h3 className="font-display text-lg text-forest font-semibold mb-2">
                  <Link href="/locations/glendale" className="hover:underline">Glendale: Men&apos;s Residential</Link>
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-2">8105 W Frier Dr, Glendale, AZ 85303</p>
                <p className="text-gray-600 text-sm leading-relaxed">West Valley home with a pool, gym, tennis and basketball courts, and private bedrooms.</p>
              </div>
              <div className="bg-cream rounded-xl p-6 border border-gray-100">
                <h3 className="font-display text-lg text-forest font-semibold mb-2">
                  <Link href="/locations/scottsdale" className="hover:underline">Scottsdale: Women&apos;s Residential</Link>
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-2">23222 N Church Rd, Scottsdale, AZ 85255</p>
                <p className="text-gray-600 text-sm leading-relaxed">North Scottsdale home with mountain views, a pool, gym, and tennis and basketball courts.</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mt-6">
              Not ready for, or stepping down from, residential care? Our{" "}
              <Link href="/locations/phoenix-php-iop" className="text-gold font-semibold hover:underline">Phoenix PHP and IOP center</Link>{" "}
              at 4160 N 108th Ave offers day and evening programs while you live at home.
            </p>
          </div>
        </div>
      </section>

      {/* Typical Day */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-1">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Daily Life
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              What a Typical Day Looks Like
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Structure is a cornerstone of residential treatment. At DRC,
              each day is intentionally designed to balance clinical work,
              wellness, rest, and community. While your specific schedule
              is tailored to your treatment plan, a typical day includes:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Morning wellness activity: yoga, meditation, breathwork, or fitness",
                "Chef-prepared breakfast with nutritional guidance from our culinary team",
                "Individual therapy session with your primary therapist (multiple times per week)",
                "Process group or psychoeducational group led by a licensed clinician",
                "Psychiatric session or medication management check-in as scheduled",
                "Lunch followed by a mindful break or outdoor time in the Arizona landscape",
                "Experiential therapy: art therapy, music therapy, or equine-assisted sessions",
                "Afternoon group: CBT skills, relapse prevention, or life skills building",
                "Free time for reflection, journaling, exercise, or peer connection",
                "Evening programming: 12-step meeting, mindfulness practice, or family session",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 bg-white rounded-lg p-4 border border-gray-100"
                >
                  <span className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-gray-600 leading-relaxed mt-6 text-sm">
              This balance of structure and flexibility is designed to help
              you develop healthy routines while giving you space to process
              what you are learning in therapy.
              To see how many hours of therapy that adds up to each week, read{" "}
              <Link
                href="/levels-of-care/residential-treatment/therapy-hours"
                className="text-gold hover:text-gold-dark font-semibold"
              >
                our residential therapy hours
              </Link>
              .
            </p>
            </div>
            <div className="w-full md:w-[380px] md:flex-shrink-0">
              <YouTubeEmbed
                youtubeId="sEC1mSR6Jrc"
                title="The First Day of Recovery: What to Expect | Desert Recovery Centers"
                caption="The first day of rehab can feel scary. Here is what walking through our door is really like."
                vertical
              />
              <VideoTranscript youtubeId="sEC1mSR6Jrc" title="The First Day of Recovery" />
            </div>
          </div>
        </div>
      </section>

      {/* Therapies */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Evidence-Based Modalities
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              Therapies Offered in Residential Treatment
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              Our clinical team draws from a broad range of evidence-based
              and experiential modalities, selecting the therapies that
              match your specific diagnosis, history, and treatment goals.
            </p>
            <div className="space-y-6">
              {[
                {
                  title: "Cognitive Behavioral Therapy (CBT)",
                  desc: "CBT helps you identify and change the thought patterns and beliefs that drive addictive behavior. You learn to recognize triggers, challenge distorted thinking, and develop healthier responses to stress, cravings, and difficult emotions.",
                },
                {
                  title: "Dialectical Behavior Therapy (DBT)",
                  desc: "DBT teaches skills in four key areas: mindfulness, distress tolerance, emotional regulation, and interpersonal effectiveness. It is particularly effective for clients who struggle with intense emotions, self-destructive behavior, or co-occurring personality disorders.",
                },
                {
                  title:
                    "Eye Movement Desensitization and Reprocessing (EMDR)",
                  desc: "EMDR is a trauma-focused therapy that helps the brain reprocess traumatic memories, reducing their emotional charge and the hold they have on present behavior. Many of our clients have experienced trauma that is intertwined with their substance use.",
                },
                {
                  title: "Motivational Interviewing",
                  desc: "This collaborative therapeutic approach strengthens your own motivation and commitment to change. Rather than telling you what to do, your therapist helps you articulate your reasons for recovery and resolve any ambivalence you feel.",
                },
                {
                  title: "Experiential and Holistic Therapies",
                  desc: "Art therapy, equine-assisted therapy, yoga, fitness programming, mindfulness meditation, and nature-based activities complement clinical work by engaging the body, reducing stress, and building coping skills that extend beyond the therapy room.",
                },
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-gold/40 pl-6">
                  <h3 className="font-display text-lg text-forest font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who Is a Good Candidate */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mb-6">
              Who Is a Good Candidate for Residential Treatment?
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Residential treatment is appropriate for individuals who need
              a higher level of structure and clinical support than
              outpatient programs can provide. You may be a good candidate
              for residential treatment if you have a moderate to severe
              substance use disorder, have attempted outpatient treatment
              without lasting success, are dealing with co-occurring mental
              health conditions, have an unstable or unsupportive home
              environment, or are stepping down from medical detox and need
              continued intensive care.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Residential treatment is also valuable for individuals who
              simply need time away from their daily environment to break
              deeply entrenched patterns. The immersive nature of the
              program creates space for the kind of deep self-examination
              and skill-building that is difficult to achieve while
              managing work, family, and social obligations
              simultaneously.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              If you are not sure whether residential is the right level of
              care, our admissions team can help. An initial clinical
              assessment over the phone can clarify which level of care
              matches your situation. Call{" "}
              <a
                href="tel:+16233050496"
                className="text-gold hover:text-gold-dark font-semibold"
              >
                (623) 305-0496
              </a>{" "}
              to speak with someone today.
            </p>
          </div>
        </div>
      </section>

      {/* What to Bring / Insurance */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-1">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Preparing for Treatment
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              What to Bring and What to Know
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              We want you to feel prepared and comfortable when you arrive.
              Our admissions team will provide a detailed packing list, but
              in general you should bring comfortable clothing for 7 to 10
              days (laundry service is available), personal hygiene items,
              any prescription medications in their original bottles, a
              journal or reading material, and comfortable shoes for fitness
              and outdoor activities.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              Electronics policies vary by facility, and your admissions
              coordinator will explain the specific guidelines for your
              location. We encourage limiting screen time during treatment
              to maximize the benefits of the immersive experience.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              Regarding insurance coverage, most major health insurance
              plans cover residential addiction treatment in Arizona.
              Desert Recovery Centers works with commercial carriers
              including Aetna, Cigna, Blue Cross Blue Shield,
              and UnitedHealthcare on an
              out-of-network basis; we are in-network with TRICARE through TriWest for residential
              treatment, PHP and IOP at all Desert Recovery Centers
              locations, and offer cash-pay options. Our admissions team
              handles the insurance verification process and will explain
              your benefits, estimated costs, and any out-of-pocket
              expenses before you commit to treatment.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              To begin the admissions process or verify your insurance, call{" "}
              <a
                href="tel:+16233050496"
                className="text-gold hover:text-gold-dark font-semibold"
              >
                (623) 305-0496
              </a>{" "}
              or complete our online{" "}
              <Link
                href="/insurance"
                className="text-gold hover:text-gold-dark font-semibold"
              >
                insurance verification form
              </Link>
              .
            </p>
            </div>
            <div className="w-full md:w-[380px] md:flex-shrink-0">
              <YouTubeEmbed
                youtubeId="aapeAd-XNpE"
                title="What Can I Bring to Rehab? | Desert Recovery Centers"
                caption="What can I bring to rehab? Your meds, a week of clothes, and something to keep your hands busy. Here is the short list."
                vertical
              />
              <VideoTranscript youtubeId="aapeAd-XNpE" title="What Can I Bring to Rehab?" />
            </div>
          </div>
        </div>
      </section>

      {/* Why DRC */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Why Desert Recovery Centers
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              What Sets DRC Apart
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "10-Bed Maximum Per Facility",
                  desc: "Our small census ensures that your treatment is not generic. Every session, group, and wellness activity is shaped by who you are, not by the needs of a large group.",
                },
                {
                  title: "Doctoral-Level Clinical Team",
                  desc: "Your care is led by licensed clinical psychologists, a psychiatrist, and experienced therapists, not technicians or entry-level counselors.",
                },
                {
                  title: "Integrated Dual Diagnosis Treatment",
                  desc: "Addiction and mental health conditions are treated together by the same clinical team. We do not refer you out for psychiatric care or treat your conditions in separate tracks.",
                },
                {
                  title: "Luxury Residential Setting",
                  desc: "Our Arizona facilities provide resort-quality accommodations — private rooms, pools, fitness centers, gourmet meals — in a clinical environment. You are here to heal, and your surroundings should support that.",
                },
                {
                  title: "Continuum of Care",
                  desc: "Residential treatment at DRC connects to every other level of care we offer: PHP, IOP, and aftercare. Your recovery pathway is continuous, not fragmented.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-6 border border-gray-100"
                >
                  <h3 className="font-display text-lg text-forest font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mb-6">
              What Comes After Residential Treatment?
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Residential treatment builds a strong foundation for
              recovery, but that foundation needs continued support. When
              you complete residential at DRC, your clinical team will
              recommend the next appropriate level of care based on your
              progress. For many clients, this means stepping down to our{" "}
              <Link
                href="/levels-of-care/php"
                className="text-gold hover:text-gold-dark font-semibold"
              >
                Partial Hospitalization Program (PHP)
              </Link>
              , which provides intensive daily programming while
              reintroducing greater independence.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              This graduated approach — moving through levels of care at a
              pace that matches your readiness — is one of the most
              effective ways to protect the progress you make in
              residential treatment and build the skills you need for
              long-term recovery.
            </p>
          </div>
        </div>
      </section>

      <ConditionFAQ items={faqs} />
      <AEOBlock
        entries={[
          {
            question:
              "What is residential addiction treatment at Desert Recovery Centers?",
            answer:
              "Desert Recovery Centers (a Joint Commission accredited luxury treatment center in Arizona) provides residential addiction and mental health treatment in facilities capped at 10 beds. Clients receive individualized care from doctoral-level clinicians including individual therapy, group counseling, psychiatric services, and holistic programming in a luxury setting.",
          },
          {
            question:
              "How long is residential treatment at Desert Recovery Centers?",
            answer:
              "Residential treatment at DRC typically lasts 30 to 90 days. Treatment length is based on the severity of addiction, co-occurring mental health conditions, and individual clinical progress. The treatment team continuously reassesses and adjusts the timeline to support the best possible outcome for each client.",
          },
          {
            question:
              "What therapies are used in residential treatment at DRC?",
            answer:
              "DRC uses evidence-based modalities including Cognitive Behavioral Therapy (CBT), Dialectical Behavior Therapy (DBT), EMDR, motivational interviewing, and experiential therapies like art therapy and equine-assisted therapy. Each client's treatment plan is individualized based on their diagnosis, history, and clinical needs.",
          },
        ]}
      />
      <RelatedPages currentPath="/levels-of-care/residential-treatment" />
      <CTASection />
      <Footer showPreferredSource={false} />
    </>
  );
}
