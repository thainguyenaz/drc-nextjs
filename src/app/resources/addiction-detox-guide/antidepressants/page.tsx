import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import ConditionFAQ from "@/components/ConditionFAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { buildMetadata, BreadcrumbSchema, MedicalWebPageSchema } from "@/lib/seo";
import type { Reviewer } from "@/lib/seo";

const PATH = "/resources/addiction-detox-guide/antidepressants";
const TITLE = "How to Taper Off Antidepressants Safely | Desert Recovery Centers";

/** Content refresh date. Shown on the page and emitted as dateModified. */
const UPDATED = "2026-12-17";
const UPDATED_LABEL = "December 17, 2026";

/**
 * Clinical review record. Leave null until a named clinician has actually
 * reviewed this version of the page; the byline and the schema reviewedBy
 * both follow it, so neither can claim a review that did not happen.
 * Taper and medication content: Dr. Greg Carr, MD (Medical Director).
 * Example once reviewed:
 *   { reviewer: "carr", line: "Medically reviewed by Dr. Greg Carr, MD, Medical Director", date: "YYYY-MM-DD" }
 */
const REVIEW: { reviewer: Exclude<Reviewer, "none">; line: string; date: string } | null = null;

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description:
    "How to taper off Zoloft, Prozac, Lexapro, Effexor and other antidepressants: proportional taper steps, timelines, withdrawal symptoms, and when to call your prescriber.",
  path: PATH,
});

const faqs = [
  {
    q: "How do you taper off antidepressants safely?",
    a: "Reduce the dose gradually with your prescriber instead of stopping all at once. Current UK guidance from NICE recommends stepping down so that each new dose is a proportion of the previous one, using smaller reductions (for example 25%, 10% or 5%) as the dose gets lower, and waiting until any withdrawal symptoms have settled or are tolerable before the next reduction. The pace is set by how you respond, not by a fixed calendar.",
  },
  {
    q: "How long does it take to wean off antidepressants?",
    a: "It depends on the medication, the dose, and how long you have taken it. People who have taken an antidepressant for only a few weeks can usually taper faster. After months or years of use, a taper commonly runs several months, and some people need longer. A taper that feels slow is usually the right pace.",
  },
  {
    q: "Can I stop antidepressants cold turkey?",
    a: "Stopping abruptly is not recommended. It raises the chance of discontinuation symptoms such as dizziness, brain zaps, nausea, insomnia, and irritability, and it makes withdrawal harder to tell apart from a return of depression or anxiety. Talk to your prescriber before changing your dose.",
  },
  {
    q: "How common is antidepressant withdrawal?",
    a: "Estimates vary. A 2024 meta-analysis in Lancet Psychiatry found that about 31% of people who stopped an antidepressant reported at least one discontinuation symptom, compared with 17% of people who stopped a placebo. Severe symptoms were less common. Researchers still disagree about the true rate, and some analyses report higher numbers, so plan the taper as if symptoms are possible.",
  },
  {
    q: "Is it withdrawal or is my depression coming back?",
    a: "Timing and type of symptoms help tell them apart. Withdrawal usually starts within days of a dose reduction, often includes physical symptoms you did not have before (dizziness, brain zaps, flu-like feelings), and eases when the previous dose is restored. A return of depression tends to build more gradually, weeks after a change, and looks like the original illness. Your prescriber can help sort out which one is happening.",
  },
  {
    q: "How do I taper off Zoloft (sertraline)?",
    a: "Sertraline has a half-life of about 26 hours, so the body clears it within days and withdrawal can show up quickly after a cut. Prescribers usually reduce it in proportional steps, with smaller reductions near the end; the liquid form or tablet splitting can make small final doses possible. See our dedicated Zoloft taper guide for detail.",
  },
  {
    q: "What is a typical taper schedule for Prozac?",
    a: "Fluoxetine and its active metabolite, norfluoxetine, stay in the body much longer than other SSRIs (fluoxetine about 1 to 4 days, norfluoxetine about 1 to 2 weeks). That long tail softens withdrawal but does not eliminate it. An illustrative taper might step from 40 mg to 30 mg, 20 mg, 10 mg, then lower doses using the liquid form before stopping, with each step held until you feel stable. Your prescriber sets the actual schedule.",
  },
  {
    q: "What helps with brain zaps?",
    a: "Brain zaps are brief electric-shock-like sensations, often set off by eye movement. They are usually a sign the last reduction was too large or too fast. The most common fix is to hold at the current dose, or return to the last dose where you felt well, then reduce in smaller steps. Tell your prescriber before adding any medication or supplement.",
  },
  {
    q: "When should I call a doctor during antidepressant withdrawal?",
    a: "Talk to your prescriber before you start, and call right away if you have thoughts of suicide or self-harm, if depression or anxiety returns severely, or if symptoms become unmanageable. If you are in crisis, call or text 988 or go to the nearest emergency room.",
  },
  {
    q: "Does insurance cover supervised antidepressant discontinuation?",
    a: "Most major insurance plans cover medically supervised antidepressant discontinuation when it is part of a broader mental health or dual diagnosis treatment program. Desert Recovery Centers accepts out-of-network coverage from most major commercial insurance plans, is in-network with TRICARE through TriWest for residential treatment, PHP and IOP at all Desert Recovery Centers locations, and offers cash-pay options. Our admissions team verifies your benefits and explains your coverage at no cost before you begin.",
  },
];

const medications = [
  {
    drug: "Sertraline (Zoloft)",
    halfLife: "About 26 hours",
    pace: "Proportional steps, smaller near the end",
    note: "Clears within days, so withdrawal can appear soon after a cut. The liquid form or tablet splitting allows small final doses.",
    href: "/resources/addiction-detox-guide/antidepressants/zoloft",
  },
  {
    drug: "Fluoxetine (Prozac)",
    halfLife: "1 to 4 days; active metabolite norfluoxetine about 1 to 2 weeks",
    pace: "Proportional steps; the long tail allows a gentler taper",
    note: "Usually the easiest SSRI to stop, but withdrawal can still occur, sometimes later than with other SSRIs.",
    href: "/resources/addiction-detox-guide/antidepressants/prozac",
  },
  {
    drug: "Escitalopram / Citalopram (Lexapro, Celexa)",
    halfLife: "About 27 to 33 hours (escitalopram); about 35 hours (citalopram)",
    pace: "Proportional steps, smaller near the end",
    note: "Final steps often need doses below the smallest tablet; the liquid form helps.",
  },
  {
    drug: "Paroxetine (Paxil)",
    halfLife: "About 21 hours",
    pace: "Slower than average, with small final steps",
    note: "One of the harder antidepressants to stop. Some prescribers switch to fluoxetine for the final phase.",
  },
  {
    drug: "Venlafaxine (Effexor)",
    halfLife: "About 5 hours; active metabolite about 11 hours",
    pace: "Slow, small steps",
    note: "Among the most likely to cause withdrawal if reduced quickly, including brain zaps. Extended-release capsules limit how finely the dose can be split, so prescribers plan the final steps carefully.",
  },
  {
    drug: "Duloxetine (Cymbalta)",
    halfLife: "About 12 hours",
    pace: "Slow, small steps",
    note: "Capsules contain beads; some prescribers supervise a bead-counting taper to reach small doses.",
  },
];

export default function AntidepressantTaperPage() {
  return (
    <>
      <MedicalWebPageSchema
        url={PATH}
        name={TITLE}
        dateModified={UPDATED}
        reviewer={REVIEW ? REVIEW.reviewer : "none"}
      />
      <BreadcrumbSchema
        items={[
          { name: "Resources", path: "/resources" },
          { name: "Medical Detox Guide", path: "/resources/detox-guide" },
          { name: "Antidepressant Taper", path: PATH },
        ]}
      />
      <Navigation />
      <PageHero
        eyebrow="Clinical Resource"
        title="How to Safely Taper Off Antidepressants"
        description="How to come off SSRIs and SNRIs under medical supervision: proportional taper steps, realistic timelines, withdrawal symptoms, and how to tell withdrawal from relapse."
        bgImage="/images/general/DRC-Treatment-Therapies-BG-Fade.jpg"
      />

      {/* Update and review line */}
      <div className="bg-cream border-b border-gold/20">
        <div className="max-w-container mx-auto px-6 py-3 text-center">
          <p className="text-xs text-sage font-body tracking-wide">
            Updated {UPDATED_LABEL}
            {REVIEW ? ` · ${REVIEW.line}` : ""}
          </p>
        </div>
      </div>

      {/* Short answer */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto bg-cream rounded-xl border border-gold/20 p-6 md:p-8">
            <h2 className="font-display text-xl md:text-2xl text-forest font-semibold mb-4">
              The Short Answer
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Taper off an antidepressant gradually with your prescriber, never all at once. Reduce in steps where each new dose is a proportion of the one before, make the steps smaller as the dose gets lower, and wait until any withdrawal symptoms settle before the next cut.
            </p>
            <p className="text-gray-700 leading-relaxed">
              After months or years of use, most tapers take several months. If symptoms flare, hold at the current dose or go back to the last dose where you felt well, then reduce more slowly.
            </p>
          </div>
        </div>
      </section>

      {/* Opening */}
      <section className="pb-16 md:pb-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mb-6">
              Stopping Antidepressants Is a Clinical Process, Not a Decision Made Alone
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Deciding to stop an antidepressant is a significant step. Whether you no longer need the medication, you are switching to a different treatment like TMS, or the side effects have become hard to live with, how you come off the drug matters as much as the decision to stop.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Stopping abruptly can cause antidepressant discontinuation syndrome: dizziness, brain zaps, nausea, insomnia, irritability, and anxiety. For most people these symptoms are mild and short-lived, but for some they are severe or last for weeks.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              How common is it? In a 2024 Lancet Psychiatry meta-analysis, about 31% of people who stopped an antidepressant reported at least one discontinuation symptom, compared with 17% of people who stopped a placebo. Researchers still debate the true rate, and some analyses put it higher. The safe assumption is that withdrawal is possible, and a slow, supervised taper is the way to lower the risk.
            </p>
          </div>
        </div>
      </section>

      {/* How tapering works */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              The Basics
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              How Long Does It Take to Wean Off Antidepressants?
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              The time needed depends on the drug, the dose, and how long you have been taking it. Someone who has taken an antidepressant for a few weeks can usually stop over a short period. After months or years of use, a taper often runs several months, and people who have struggled with earlier attempts may need longer.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Current guidance from the UK&apos;s National Institute for Health and Care Excellence (NICE) recommends reducing the dose in stages, with each new dose a proportion of the previous one (for example, half), and switching to smaller reductions such as 25%, 10% or 5% as the dose gets lower. The next reduction waits until any withdrawal symptoms have resolved or are tolerable.
            </p>
            <h3 className="font-display text-lg text-forest font-semibold mt-8 mb-3">
              Why the last steps are the hardest
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              SSRIs act on the serotonin transporter, and the relationship between dose and effect is not a straight line. At higher doses, a cut of a few milligrams barely changes how much of the transporter the drug occupies. At low doses, the same cut changes it a lot. That is why equal milligram reductions (for example, dropping sertraline by 50 mg each time) tend to feel fine early and rough at the end.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Proportional reductions keep each step similar in effect. The final doses are often smaller than the smallest tablet, so prescribers use liquid formulations, tablet splitting, or, for some capsules, bead counting to get there.
            </p>
          </div>
        </div>
      </section>

      {/* Withdrawal symptoms */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Discontinuation Syndrome
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              What Are Antidepressant Withdrawal Symptoms?
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Withdrawal, clinically called antidepressant discontinuation syndrome, mixes physical and psychological effects. Drugs the body clears quickly, such as venlafaxine (Effexor) and paroxetine (Paxil), are more likely to cause it than fluoxetine (Prozac), which lingers for days to weeks. Symptoms usually start within a few days of a dose reduction.
            </p>
            <div className="space-y-6">
              {[
                {
                  title: "Brain Zaps",
                  desc: "Brief electric-shock sensations in the head, often triggered by eye movement. One of the most distinctive symptoms, and a common sign that the last reduction was too large.",
                },
                {
                  title: "Dizziness and Balance Problems",
                  desc: "Lightheadedness, vertigo, or feeling unsteady on your feet. Stay hydrated, change positions slowly, and tell your prescriber; slowing the taper usually helps.",
                },
                {
                  title: "Nausea and Flu-Like Symptoms",
                  desc: "Nausea, stomach upset, sweating, chills, and aches are common in the first week or two after a reduction and usually pass as the body adjusts.",
                },
                {
                  title: "Insomnia and Vivid Dreams",
                  desc: "Trouble falling or staying asleep and unusually vivid dreams are common, especially with SNRIs like venlafaxine.",
                },
                {
                  title: "Anxiety, Irritability, and Mood Swings",
                  desc: "Emotional reactivity, a short temper, tearfulness, and anxiety often show up during a taper. They usually ease as the taper settles, but they deserve clinical attention if they are severe.",
                },
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-gold/40 pl-6">
                  <h3 className="font-display text-lg text-forest font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Withdrawal vs relapse */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Withdrawal or Relapse?
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              How to Tell Withdrawal From Depression Coming Back
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h3 className="font-display text-lg text-forest font-semibold mb-3">More likely withdrawal</h3>
                <ul className="space-y-2 text-gray-600 text-sm leading-relaxed list-disc pl-5">
                  <li>Starts within days of a dose reduction</li>
                  <li>Includes physical symptoms you did not have before: dizziness, brain zaps, flu-like feelings</li>
                  <li>Eases within days if the previous dose is restored</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h3 className="font-display text-lg text-forest font-semibold mb-3">More likely relapse</h3>
                <ul className="space-y-2 text-gray-600 text-sm leading-relaxed list-disc pl-5">
                  <li>Builds gradually, often weeks after a change</li>
                  <li>Looks like the original illness: low mood, loss of interest, hopelessness</li>
                  <li>Does not resolve quickly when the dose goes back up</li>
                </ul>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mt-6">
              The two can overlap, which is one of the main reasons to taper with a prescriber who knows your history. Returning symptoms are a clinical question to work through, not a failure.
            </p>
          </div>
        </div>
      </section>

      {/* Medication-specific notes */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              By Medication
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              Tapering by Medication
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-sm">
              Half-lives are approximate and vary from person to person. These notes are general; your actual schedule must come from a prescriber who knows your dose, how long you have taken it, your medical history, and how you respond to each step.
            </p>
            <div className="space-y-4">
              {medications.map((item, i) => (
                <div key={i} className="bg-cream rounded-xl p-5 border border-gray-100">
                  <h3 className="font-display text-base text-forest font-semibold mb-3">
                    {item.href ? (
                      <Link href={item.href} className="hover:underline">
                        {item.drug}
                      </Link>
                    ) : (
                      item.drug
                    )}
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <div>
                      <p className="text-sage text-xs font-semibold uppercase tracking-wide mb-1">Half-life</p>
                      <p className="text-gray-600">{item.halfLife}</p>
                    </div>
                    <div>
                      <p className="text-sage text-xs font-semibold uppercase tracking-wide mb-1">Typical taper approach</p>
                      <p className="text-gray-600">{item.pace}</p>
                    </div>
                  </div>
                  <p className="text-gray-500 text-xs italic">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Managing symptoms */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Symptom Management
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              Managing Taper Symptoms
            </h2>
            <div className="space-y-6">
              {[
                {
                  title: "Adjust the Pace First",
                  desc: "When symptoms flare, the most common and best-supported response is to hold at the current dose, or return to the last dose where you felt well, and then reduce in smaller steps. Your prescriber makes that call with you.",
                },
                {
                  title: "Brain Zaps and Dizziness",
                  desc: "Both usually point to a step that was too big. Hydration, slow position changes, and rest help in the moment; a smaller next step helps more.",
                },
                {
                  title: "Sleep",
                  desc: "Keep a consistent bedtime, limit caffeine after midday, and dim the lights in the evening. Ask your prescriber before adding sleep aids, including over-the-counter ones like melatonin.",
                },
                {
                  title: "Mood and Anxiety",
                  desc: "CBT, mindfulness, and peer support help manage flare-ups during a taper. Sometimes the answer is that the medication is still needed for now; that is a clinical decision, not a setback.",
                },
                {
                  title: "Supplements",
                  desc: "Evidence that supplements ease discontinuation symptoms is limited, and some interact with antidepressants. Tell your prescriber before adding anything.",
                },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                  <h3 className="font-display text-lg text-forest font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* When to call a doctor */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Safety
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              When to Call a Doctor
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-lg text-forest font-semibold mb-4">
                  Before You Start
                </h3>
                <div className="space-y-3">
                  {[
                    "Before making any change to your antidepressant dose, including stopping",
                    "Before switching between antidepressants",
                    "If you are pregnant, nursing, or planning to become pregnant",
                    "If you take other psychiatric medications or have a complex medical history",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-cream rounded-lg p-3 border border-gray-100">
                      <span className="w-2 h-2 bg-sage rounded-full mt-2 flex-shrink-0" />
                      <p className="text-gray-600 text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-display text-lg text-forest font-semibold mb-4">
                  Call Immediately If
                </h3>
                <div className="space-y-3">
                  {[
                    "You have thoughts of suicide or self-harm",
                    "Depression or anxiety returns severely",
                    "Withdrawal symptoms become unmanageable or include fainting",
                    "You have thoughts of harming someone else",
                    "Any symptom feels like a medical emergency",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-cream rounded-lg p-3 border border-red-100">
                      <span className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-gray-600 text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-4 italic">
                  If you are in crisis, call or text 988, the Suicide &amp; Crisis Lifeline, or go to your nearest emergency room.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DRC approach */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <span className="text-sage font-body text-sm tracking-[0.2em] uppercase font-medium">
              Our Approach
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-forest font-semibold mt-4 mb-8">
              Antidepressant Discontinuation at Desert Recovery Centers
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Individual Taper Planning",
                  desc: "Our psychiatric provider and medical director plan each taper around the specific medication, dose, length of use, and medical history. There is no one-size-fits-all schedule.",
                },
                {
                  title: "Treating the Underlying Condition",
                  desc: "Stopping an antidepressant is easier when the condition it was prescribed for is being actively treated. Our clinicians deliver CBT, DBT, EMDR, and other evidence-based therapies alongside the taper.",
                },
                {
                  title: "Close Observation in Residential Care",
                  desc: "In residential treatment, symptoms that appear during a taper are noticed and brought to the psychiatric provider quickly, instead of waiting for the next outpatient appointment.",
                },
                {
                  title: "TMS as an Option",
                  desc: "If you are coming off antidepressants because they did not work, Transcranial Magnetic Stimulation (TMS) is a non-medication treatment for depression worth discussing with your clinician.",
                },
                {
                  title: "Dual Diagnosis Care",
                  desc: "Many people tapering an antidepressant also have a substance use disorder. Our dual diagnosis program treats both at the same time.",
                },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                  <h3 className="font-display text-lg text-forest font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Internal links */}
            <div className="mt-10 pt-8 border-t border-gray-200">
              <h3 className="font-display text-lg text-forest font-semibold mb-4">Related Resources</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: "How to Wean Off Zoloft", href: "/resources/addiction-detox-guide/antidepressants/zoloft" },
                  { label: "How to Taper Off Prozac", href: "/resources/addiction-detox-guide/antidepressants/prozac" },
                  { label: "Depression Treatment", href: "/mental-health/depression-treatment" },
                  { label: "Anxiety Treatment", href: "/mental-health/anxiety-treatment" },
                  { label: "TMS Therapy", href: "/treatments/tms-therapy" },
                  { label: "Dual Diagnosis Treatment", href: "/treatments/dual-diagnosis-treatment" },
                  { label: "Prescription Drug Addiction", href: "/addiction/prescription-drug-addiction-treatment" },
                  { label: "Mental Health Assessment", href: "/resources/mental-health-assessment" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm bg-sage/10 text-sage font-medium px-4 py-2 rounded-full hover:bg-sage hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConditionFAQ items={faqs} />
      <CTASection />
      <Footer />
    </>
  );
}
