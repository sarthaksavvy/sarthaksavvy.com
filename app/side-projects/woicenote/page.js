import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Code2,
  ExternalLink,
  Megaphone,
  MessageSquare,
  ShoppingBag,
  Users,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../../components/Breadcrumbs";
import JsonLd from "../../components/JsonLd";
import { ogImages, pageMetadata } from "../../seo";
import {
  breadcrumbSchema,
  graph,
  organizationSchema,
  personSchema,
  softwareApplicationSchema,
  webPageSchema,
} from "../../structuredData";
import { projectByPath } from "../../content/projects";

const SITE = "https://woicenote.com";

const DESCRIPTION =
  "WoiceNote is a WhatsApp Business platform built on Meta's official Cloud API — send broadcasts, reply from a shared team inbox, and automate answers with chatbots, with 0% markup on Meta fees.";

export const metadata = pageMetadata({
  title: "WoiceNote - WhatsApp Business Inbox, Broadcasts & Chatbots | Sarthak Shrivastava",
  description: DESCRIPTION,
  path: "/side-projects/woicenote",
  image: ogImages.woicenote,
});

// The same record the index page and the /side-projects/woicenote.md mirror
// render from, so the product is described identically wherever it appears.
const project = projectByPath("/side-projects/woicenote");

// The same trail feeds the BreadcrumbList markup and the visible
// breadcrumb nav below, so the two cannot drift apart.
const BREADCRUMB_TRAIL = [
  { name: "Products", path: "/side-projects" },
  { name: "WoiceNote", path: "/side-projects/woicenote" },
];

const structuredData = graph(
  personSchema(),
  organizationSchema(),
  webPageSchema({
    path: "/side-projects/woicenote",
    name: "WoiceNote — WhatsApp Business inbox, broadcasts and chatbots",
    description: DESCRIPTION,
    primaryImage: project.image,
  }),
  softwareApplicationSchema({
    name: "WoiceNote",
    description: DESCRIPTION,
    url: SITE,
    path: "/side-projects/woicenote",
    image: ogImages.woicenote.url,
    applicationCategory: "BusinessApplication",
    features: project.features,
  }),
  breadcrumbSchema(BREADCRUMB_TRAIL)
);

export default function WoiceNoteProject() {
  const features = [
    {
      icon: <Megaphone size={24} className="text-accent" />,
      title: "Broadcasts & Campaigns",
      description:
        "Reach opted-in customers with official Meta-approved templates and track delivered, read, clicked and replied metrics in real time without risking a number ban.",
    },
    {
      icon: <MessageSquare size={24} className="text-accent" />,
      title: "Shared Team Inbox",
      description:
        "Give sales and support teammates one shared inbox on your official WhatsApp Business number — assign chats, leave internal notes, tag customers and keep full history.",
    },
    {
      icon: <Bot size={24} className="text-accent" />,
      title: "Chatbots & Auto-Reply",
      description:
        "Build visual branching chatbots and keyword auto-replies without code. Qualify leads, share pricing or store hours, and hand complex questions over to your team.",
    },
    {
      icon: <Users size={24} className="text-accent" />,
      title: "Contacts, Segments & Drips",
      description:
        "Import contacts via CSV with opt-in consent tracking, group customers into dynamic saved segments, and run multi-step timed drip follow-ups automatically.",
    },
    {
      icon: <ShoppingBag size={24} className="text-accent" />,
      title: "Flows, Catalogs & Payments",
      description:
        "Collect bookings and forms with native WhatsApp Flows, share product catalogs, and send Razorpay or Stripe payment links directly inside inbox chats.",
    },
    {
      icon: <Code2 size={24} className="text-accent" />,
      title: "REST API & Webhooks",
      description:
        "Connect your website, store or backend using public REST APIs and webhooks to trigger transactional messages and sync customer events.",
    },
  ];

  const steps = [
    {
      title: "Connect your number",
      description:
        "Sign up through Meta's official WhatsApp Business Cloud API flow and connect your number with 0% markup on Meta's per-message fees.",
    },
    {
      title: "Organize & automate",
      description:
        "Import opted-in contacts, invite your team to the shared inbox, and set up keyword auto-replies or visual chatbot flows.",
    },
    {
      title: "Broadcast & convert",
      description:
        "Send targeted campaigns, follow up with drip sequences, and track deliveries, reads and replies from one workspace.",
    },
  ];

  const plans = [
    {
      name: "Free",
      price: "₹0/mo",
      points: [
        "Free forever, no card needed",
        "1 WhatsApp number, 1 team seat, up to 250 contacts",
        "Broadcasts (100 people/day) & simple chatbot menu",
        "0% Meta message markup",
      ],
    },
    {
      name: "Starter",
      price: "₹799/mo",
      points: [
        "Billed yearly (₹9,590/yr + 18% GST)",
        "1 WhatsApp number, 2 team seats, up to 2,000 contacts",
        "Shared team inbox, saved segments & scheduling",
        "0% Meta message markup",
      ],
    },
    {
      name: "Growth",
      price: "₹1,999/mo",
      points: [
        "7-day free trial, billed yearly (₹23,990/yr + 18% GST)",
        "2 WhatsApp numbers, 5 team seats, up to 25,000 contacts",
        "Branching chatbots, click tracking, REST API & webhooks",
        "0% Meta message markup",
      ],
    },
    {
      name: "Scale",
      price: "₹3,999/mo",
      points: [
        "Billed yearly (₹47,990/yr + 18% GST)",
        "5 WhatsApp numbers, 15 team seats, unlimited contacts",
        "Branching chatbots, REST API, webhooks & priority support",
        "0% Meta message markup",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink py-16 px-6">
      <JsonLd data={structuredData} />
      <div className="container mx-auto max-w-6xl">
        <Breadcrumbs trail={BREADCRUMB_TRAIL} />
        {/* Back Navigation */}
        <div className="mb-12">
          <Link
            href="/side-projects"
            className="inline-flex items-center gap-2 text-ink/70 hover:text-ink transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Products
          </Link>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h1 className="font-display text-5xl md:text-6xl mb-6">
              WoiceNote
            </h1>
            <p className="text-xl text-ink/70 mb-8">
              Talk to your customers where they already are. A WhatsApp Business
              platform built on Meta&apos;s official Cloud API for broadcasts,
              shared team inboxes and chatbots — with 0% markup on Meta fees.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={SITE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3 rounded-full font-medium hover:bg-accent hover:text-ink transition-colors"
              >
                Visit WoiceNote
                <ExternalLink size={18} />
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 bg-transparent border border-ink/20 text-ink px-6 py-3 rounded-full font-medium hover:bg-line/60 transition-colors"
              >
                Learn More
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
          <div className="relative aspect-[1200/630] rounded-3xl overflow-hidden shadow-xl border border-line">
            <Image
              src="/images/projects/woicenote.png"
              alt="WoiceNote — WhatsApp Business inbox, broadcasts and chatbots"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Project Overview */}
        <div className="mb-20">
          <h2
            className="font-display italic text-3xl mb-6 text-accentText"
            id="overview"
          >
            Project Overview
          </h2>
          <div className="bg-paper border border-line rounded-3xl p-8 shadow-lg">
            <p className="text-ink/70 mb-6">
              Small businesses run on WhatsApp, yet most teams end up passing a
              single phone around the office or paying steep markups on top of
              Meta&apos;s messaging rates just to send a campaign or share an
              inbox.
            </p>
            <p className="text-ink/70">
              WoiceNote connects directly to Meta&apos;s official WhatsApp
              Business Cloud API with zero markup on message fees — Meta bills
              your business directly at its official rates, and customer-initiated
              service replies within 24 hours stay free. From one workspace,
              teams can run broadcasts, collaborate in a shared inbox, automate
              common replies with chatbots, and integrate via REST API and
              webhooks.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-20" id="features">
          <h2 className="font-display italic text-3xl mb-8 text-accentText">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-paper border border-line rounded-3xl p-8 shadow-lg"
              >
                <div className="flex items-center gap-4 mb-4">
                  {feature.icon}
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-ink/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-20">
          <h2 className="font-display italic text-3xl mb-8 text-accentText">
            How It Works
          </h2>
          <div className="bg-paper border border-line rounded-3xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div key={step.title} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-ink text-paper flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-ink/70">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-20">
          <h2 className="font-display italic text-3xl mb-8 text-accentText">
            Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className="bg-paper border border-line rounded-3xl p-8 shadow-lg"
              >
                <div className="flex items-baseline justify-between mb-6">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <span className="font-display italic text-3xl text-accentText">
                    {plan.price}
                  </span>
                </div>
                <ul className="space-y-2">
                  {plan.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-ink/70"
                    >
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mb-20">
          <h2 className="font-display italic text-3xl mb-8 text-accentText">
            Get Started Now
          </h2>
          <div className="bg-paper border border-line rounded-3xl p-8 shadow-lg text-center">
            <p className="text-xl text-ink/70 mb-8 max-w-2xl mx-auto">
              Start on the free forever plan with no credit card required, or
              try Growth free for 7 days.
            </p>
            <a
              href={SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ink text-paper px-8 py-4 rounded-full font-medium hover:bg-accent hover:text-ink transition-colors text-lg"
            >
              Visit WoiceNote
              <ExternalLink size={20} />
            </a>
          </div>
        </div>

        {/* Back to Projects */}
        <div className="text-center">
          <Link
            href="/side-projects"
            className="inline-flex items-center gap-2 text-ink/70 hover:text-ink transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}
