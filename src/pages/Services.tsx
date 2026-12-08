import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight, Target, Brain, DollarSign, Globe, Building2, Lightbulb, Rocket, BarChart3, CheckCircle, TrendingUp, Zap, Bot, Workflow
} from "lucide-react";
import MainNavbar from "@/components/MainNavbar";
import MainFooter from "@/components/MainFooter";

const Services = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "name": "NLG Consulting", "url": "https://www.nlgconsulting.co", "logo": "https://www.nlgconsulting.co/logo.svg",
        "description": "AI automation, AI consulting, growth systems and strategic execution for small businesses, professional firms and growing B2B companies.",
        "founder": { "@type": "Person", "name": "Gregory Brenig", "jobTitle": "Founder & CEO" },
        "areaServed": ["Europe", "North America", "Middle East"]
      },
      {
        "@type": "Service", "name": "AI Automation, Consulting & Growth Services", "provider": { "@type": "Organization", "name": "NLG Consulting" },
        "description": "AI consulting, workflow automation, sales systems and strategic execution for small businesses, professional firms and growing B2B companies.",
        "url": "https://www.nlgconsulting.co/services", "serviceType": "AI Consulting, Automation & Growth Systems"
      },
      { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.nlgconsulting.co" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.nlgconsulting.co/services" }
      ]},
      { "@type": "FAQPage", "mainEntity": [
        { "@type": "Question", "name": "What does NLG Consulting do?", "acceptedAnswer": { "@type": "Answer", "text": "NLG Consulting helps small and growing businesses identify and implement useful AI, automation, sales and growth systems. Engagements can include AI consulting, workflow automation, AI agents, CRM and revenue systems, outbound infrastructure and strategic advisory." }},
        { "@type": "Question", "name": "Who are NLG's services for?", "acceptedAnswer": { "@type": "Answer", "text": "Small businesses, professional firms and growing B2B companies that want to use AI and automation to improve operations, increase capacity, strengthen sales or create more efficient growth systems. NLG also has specialist experience in FinTech, PropTech and SaaS." }},
        { "@type": "Question", "name": "How is NLG different from a traditional agency?", "acceptedAnswer": { "@type": "Answer", "text": "We are operator-led — we build and scale companies ourselves. Every engagement is tied to business outcomes, not deliverables. We combine strategy with execution: AI workflows, outbound systems, conversion websites, and revenue operations deployed end-to-end." }},
        { "@type": "Question", "name": "How quickly can I expect results?", "acceptedAnswer": { "@type": "Answer", "text": "Timing depends on the workflow, data access and number of systems involved. NLG starts with a bounded, measurable scope so the business can validate value before expanding the implementation." }}
      ]}
    ]
  };

  const serviceCards = [
    { icon: <Brain className="w-8 h-8" />, title: "AI Consulting", description: "Practical AI strategy tied to business operations, revenue, and growth — not generic technology assessments.", link: "/ai-consulting", cta: "Explore AI Consulting" },
    { icon: <Workflow className="w-8 h-8" />, title: "AI Workflow Automation", description: "Design and deploy AI-powered workflows for sales, marketing, content, and operations using Claude, GPT, Make, and custom pipelines.", link: "/ai-automation", cta: "Explore Automation" },
    { icon: <Bot className="w-8 h-8" />, title: "AI Agents & Agentic Systems", description: "Custom agents built on Claude, GPT, and agentic frameworks for research, prospecting, content, and multi-step workflows.", link: "/ai-agents-for-business", cta: "Explore AI Agents" },
    { icon: <TrendingUp className="w-8 h-8" />, title: "AI Sales & RevOps", description: "AI-enhanced outbound architecture, pipeline systems, CRM workflows, and revenue operations for qualified meeting generation.", link: "/ai-sales-automation", cta: "Explore AI Sales" },
    { icon: <Target className="w-8 h-8" />, title: "Outbound & Lead Generation", description: "AI-enhanced SDR infrastructure, multichannel outbound systems, and B2B meeting generation at scale.", link: "/sales", cta: "Explore Outbound" },
    { icon: <Globe className="w-8 h-8" />, title: "GTM & Go-to-Market Strategy", description: "Market entry, positioning, commercial model, and revenue architecture for new products and geographies.", link: "/go-to-market", cta: "Explore GTM" },
    { icon: <Lightbulb className="w-8 h-8" />, title: "Strategic Advisory", description: "Execution-focused advisory for founders: offer clarity, GTM structure, AI adoption planning, and commercial model review.", link: "/advisory", cta: "Explore Advisory" },
    { icon: <Rocket className="w-8 h-8" />, title: "Conversion Websites & SEO", description: "Revenue-ready websites, landing pages, and SEO authority assets — built as business tools, not design projects.", link: "/web", cta: "Explore Web & SEO" }
  ];

  return (
    <>
      <Helmet>
        <title>AI Automation, Consulting & Growth Services | NLG</title>
        <meta name="description" content="AI automation, AI consulting, sales systems and strategic execution for small and growing businesses. Start with the business outcome; NLG handles the technology and implementation." />
        <link rel="canonical" href="https://www.nlgconsulting.co/services" />
        <link rel="alternate" hrefLang="en" href="https://www.nlgconsulting.co/services" />
        <link rel="alternate" hrefLang="fr" href="https://www.nlgconsulting.co/fr/services" />
        <link rel="alternate" hrefLang="x-default" href="https://www.nlgconsulting.co/services" />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.nlgconsulting.co/services" />
        <meta property="og:title" content="AI Automation, Consulting & Growth Services | NLG Consulting" />
        <meta property="og:description" content="AI automation, consulting, sales systems and strategic execution for small and growing businesses." />
        <meta property="og:image" content="https://www.nlgconsulting.co/logo.svg" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <MainNavbar />

        {/* Hero */}
        <section className="pt-32 md:pt-40 pb-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <Badge variant="outline" className="px-4 py-2 text-sm mb-6">AI · Automation · Revenue · Optimisation</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Start With What You Want to Improve — Not the Technology</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Save time. Reduce costs. Increase revenue. Improve conversion, margins or customer experience. Tell us the business outcome — we identify the right combination of AI, automation, growth systems and strategic support.
            </p>
            <Button asChild size="lg" className="text-base px-8">
              <Link to="/book">Book a Strategy Call <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
        </section>

        {/* SEO Content */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="prose prose-lg text-muted-foreground max-w-none">
              <h2 className="text-3xl font-bold text-foreground mb-6">Technology Should Create Business Leverage</h2>
              <p>You do not need to know which AI model, automation platform or integration you need before talking to us. You also do not need to have a major operational problem. We can improve an already healthy business by increasing capacity, speed, consistency, revenue or profitability.</p>
              <p>NLG Consulting brings the structure. We combine <Link to="/ai-consulting" className="text-primary hover:underline font-medium">AI consulting</Link>, <Link to="/ai-automation" className="text-primary hover:underline font-medium">workflow automation</Link>, <Link to="/ai-agents-for-business" className="text-primary hover:underline font-medium">agentic AI systems</Link>, <Link to="/sales" className="text-primary hover:underline font-medium">outbound infrastructure</Link>, and <Link to="/advisory" className="text-primary hover:underline font-medium">strategic advisory</Link> into growth systems that generate qualified meetings and measurable revenue.</p>
              <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Built by Operators, for Operators</h3>
              <p>We've built and scaled companies across <Link to="/ai-for-proptech" className="text-primary hover:underline font-medium">PropTech</Link>, <Link to="/ai-for-fintech" className="text-primary hover:underline font-medium">FinTech</Link>, and SaaS. Our <Link to="/ventures" className="text-primary hover:underline font-medium">venture portfolio</Link> and <Link to="/use-cases" className="text-primary hover:underline font-medium">use cases</Link> demonstrate the same operating discipline we apply to client engagements.</p>
            </div>
          </div>
        </section>

        {/* Service Cards */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Growth Systems Stack</h2>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12">Eight integrated capabilities designed to build, operate, and scale your commercial engine.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {serviceCards.map((service, i) => (
                <Link to={service.link} key={i}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                    <CardContent className="pt-6">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">{service.icon}</div>
                      <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                      <span className="text-primary text-sm font-medium flex items-center gap-1">{service.cta} <ArrowRight className="w-3 h-3" /></span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            <nav aria-label="Specialised commercial services" className="mt-12 rounded-xl border border-border bg-background p-6 md:p-8">
              <h3 className="text-xl font-semibold mb-3">Explore specialised commercial services</h3>
              <p className="text-sm text-muted-foreground mb-5">
                Find the right approach for prospecting, qualified meetings, go-to-market execution or sales automation.
              </p>
              <ul className="grid gap-4 md:grid-cols-2">
                <li><Link to="/b2b-lead-generation-agency" className="font-medium text-primary hover:underline">B2B lead generation agency</Link><p className="mt-1 text-sm text-muted-foreground">Target accounts, coordinate outreach and build a measurable qualified pipeline.</p></li>
                <li><Link to="/appointment-setting" className="font-medium text-primary hover:underline">B2B appointment setting</Link><p className="mt-1 text-sm text-muted-foreground">Qualify conversations and organise meetings with relevant decision-makers.</p></li>
                <li><Link to="/go-to-market-consulting" className="font-medium text-primary hover:underline">Go-to-market consulting</Link><p className="mt-1 text-sm text-muted-foreground">Clarify positioning, market entry, channels and execution priorities.</p></li>
                <li><Link to="/ai-sales-automation" className="font-medium text-primary hover:underline">AI sales automation</Link><p className="mt-1 text-sm text-muted-foreground">Connect prospecting, follow-up and CRM workflows around your sales process.</p></li>
              </ul>
            </nav>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">How We Build Growth Systems</h2>
            <div className="space-y-8">
              {[
                { step: "1", title: "Audit & Diagnosis", desc: "Map your current commercial architecture — AI readiness, outbound process, pipeline visibility, conversion flows — and identify the highest-leverage opportunities." },
                { step: "2", title: "System Design", desc: "Design the growth system architecture: AI workflows, outbound sequences, CRM logic, conversion assets, and reporting — tailored to your market and commercial objectives." },
                { step: "3", title: "Deploy & Execute", desc: "Build and deploy AI systems, outbound infrastructure, and conversion assets. Operational within weeks, not months." },
                { step: "4", title: "Optimise & Scale", desc: "Measure, iterate, and compound. Refine targeting, improve conversion, expand channels, and scale what generates qualified pipeline." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">{item.step}</div>
                  <div><h3 className="text-xl font-semibold mb-1">{item.title}</h3><p className="text-muted-foreground">{item.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EEAT */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-8">Why Companies Trust NLG</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Operator Experience", desc: "Founded and scaled companies across PropTech, FinTech, and SaaS — we bring operating experience, not just advisory." },
                { title: "Published Authority", desc: "Author of 'Level Up in Fractional Real Estate' — recognised thought leader in AI systems and growth architecture." },
                { title: "Global Execution", desc: "15+ years across Europe, North America, and the Middle East — serving FinTech, PropTech, and B2B companies worldwide." },
                { title: "Measurable Outcomes", desc: "1,500+ qualified meetings generated, 50+ conversion websites deployed, and AI systems operating across multiple industries." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start p-4">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div><h3 className="font-semibold mb-1">{item.title}</h3><p className="text-sm text-muted-foreground">{item.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {[
                { q: "What does NLG Consulting do?", a: "We help small and growing businesses identify and implement useful AI, automation, sales and growth systems — from workflow automation and AI agents to CRM, outbound and strategic advisory." },
                { q: "Who are your services for?", a: "Small businesses, professional firms and growing B2B companies that want to save time, improve operations, increase commercial capacity or structure growth. We also have specialist experience in FinTech, PropTech and SaaS." },
                { q: "How is NLG different from a traditional agency?", a: "We're operator-led — we build and scale companies ourselves. Every engagement is tied to business outcomes. We combine strategy with execution: AI workflows, outbound systems, conversion websites, and RevOps deployed end-to-end." },
                { q: "How quickly will I see results?", a: "It depends on the workflow, integrations and data readiness. We start with a bounded scope and a measurable outcome so you can validate value before expanding." }
              ].map((item, i) => (
                <div key={i} className="border-b border-border pb-6">
                  <h3 className="text-lg font-semibold mb-2">{item.q}</h3>
                  <p className="text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-primary text-primary-foreground">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Build Your Growth System</h2>
            <p className="text-lg opacity-90 mb-8">Book a strategy call to discuss your AI adoption, outbound architecture, revenue operations, or commercial performance challenges.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="text-base px-8">
                <Link to="/book">Book a Strategy Call <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-muted/30" aria-label="International services and choosing the right engagement">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-6">Choosing an AI or B2B Growth Partner</h2>
            <p className="text-muted-foreground mb-6">NLG considers international project enquiries in English and French. Availability, time zones, integrations, data handling and jurisdiction-specific obligations are scoped before an engagement.</p>
            <div className="space-y-5">
              <div><h3 className="text-xl font-semibold mb-2">AI consulting or AI automation?</h3><p className="text-muted-foreground">Choose <Link to="/ai-consulting" className="text-primary underline">AI consulting</Link> for workflow diagnosis and a practical roadmap, or <Link to="/ai-automation" className="text-primary underline">AI automation</Link> to implement agreed operational workflows.</p></div>
              <div><h3 className="text-xl font-semibold mb-2">Lead generation or appointment setting?</h3><p className="text-muted-foreground"><Link to="/b2b-lead-generation-agency" className="text-primary underline">B2B lead generation</Link> covers targeting, research and outreach. <Link to="/appointment-setting" className="text-primary underline">Appointment setting</Link> focuses on qualified conversations and scheduling relevant meetings.</p></div>
              <div><h3 className="text-xl font-semibold mb-2">How can an international team get started?</h3><p className="text-muted-foreground">Share your business, market, current systems and objective through our <Link to="/contact" className="text-primary underline">project contact form</Link>, or <Link to="/book" className="text-primary underline">book an introductory call</Link>. Delivery terms are assessed case by case.</p></div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-background" aria-label="Fixed-scope AI engagements">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold mb-4">Practical AI engagements, quoted upfront</h2>
            <p className="text-muted-foreground mb-8">Choose a starting scope. Deliverables, acceptance criteria, dependencies and price are agreed before work starts. Any recurring costs are identified separately.</p>
            <div className="grid gap-5 md:grid-cols-3">
              <article className="rounded-xl border border-border p-6 flex flex-col">
                <h3 className="text-xl font-semibold mb-3">AI workflow assessment</h3>
                <p className="text-sm text-muted-foreground mb-5 flex-1">Process mapping, potential efficiency gains and a prioritised implementation roadmap.</p>
                <Link to="/ai-consulting" className="text-primary underline mb-4">Explore the service</Link>
                <Button asChild><Link to="/contact">Request a quote</Link></Button>
              </article>
              <article className="rounded-xl border border-border p-6 flex flex-col">
                <h3 className="text-xl font-semibold mb-3">Automation pilot</h3>
                <p className="text-sm text-muted-foreground mb-5 flex-1">One agreed workflow, integrations, acceptance tests and handover documentation.</p>
                <Link to="/ai-automation" className="text-primary underline mb-4">Explore the service</Link>
                <Button asChild><Link to="/contact">Request a quote</Link></Button>
              </article>
              <article className="rounded-xl border border-border p-6 flex flex-col">
                <h3 className="text-xl font-semibold mb-3">AI sales system</h3>
                <p className="text-sm text-muted-foreground mb-5 flex-1">Lead qualification, CRM follow-up and sales task automation within an agreed scope.</p>
                <Link to="/ai-sales-automation" className="text-primary underline mb-4">Explore the service</Link>
                <Button asChild><Link to="/contact">Request a quote</Link></Button>
              </article>
            </div>
          </div>
        </section>

        <MainFooter />
      </div>
    </>
  );
};

export default Services;
