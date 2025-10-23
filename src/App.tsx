import { useState, useEffect } from 'react';
import {
  ChevronRight,
  Cpu,
  Code,
  TrendingUp,
  Target,
  Zap,
  Shield,
  Users,
  Database,
  Server,
  BarChart3,
  CheckCircle2,
  Rocket,
  Brain,
  Globe,
  Lock,
  Phone,
  MessageSquare,
  Clock,
  Sparkles,
  DollarSign,
  Calendar
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [
    { id: 'overview', title: 'Overview', icon: Target },
    { id: 'modules', title: 'AI Modules', icon: Brain },
    { id: 'advantages', title: 'Advantages', icon: Zap },
    { id: 'roadmap', title: 'Roadmap', icon: Calendar },
    { id: 'budget', title: 'Budget', icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-blue-950/20 via-slate-950 to-emerald-950/20 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none" />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrollY > 50 ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-blue-500/20' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-400 rounded-xl blur-lg opacity-50 animate-pulse" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-400 rounded-xl flex items-center justify-center shadow-xl">
                  <Zap className="w-7 h-7 text-white" fill="white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-300 bg-clip-text text-transparent">
                  True BDC
                </h1>
                <p className="text-xs text-slate-400 font-medium">AI-Native BDC Platform</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-1 bg-slate-800/50 backdrop-blur-sm rounded-xl p-1.5 border border-slate-700/50">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`relative px-3 py-2 rounded-lg text-xs font-medium transition-all duration-300 flex items-center space-x-1.5 ${
                      activeSection === section.id
                        ? 'text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {activeSection === section.id && (
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-lg shadow-lg animate-fadeIn" />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{section.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {activeSection === 'overview' && <OverviewSection />}
          {activeSection === 'modules' && <ModulesSection />}
          {activeSection === 'advantages' && <AdvantagesSection />}
          {activeSection === 'roadmap' && <RoadmapSection />}
          {activeSection === 'budget' && <BudgetSection />}
        </div>
      </main>

      <footer className="relative z-10 border-t border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Globe className="w-5 h-5 text-emerald-400" />
              <p className="text-sm text-slate-400">
                True BDC — AI-Native Business Development Center
              </p>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-500">
              <Lock className="w-4 h-4" />
              <span>Confidential & Proprietary</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function OverviewSection() {
  return (
    <div className="space-y-12">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-600 p-16 shadow-2xl animate-slideUp">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAgMS4xLS45IDItMiAycy0yLS45LTItMiAuOS0yIDItMiAyIC45IDIgMm0wIDI4YzAgMS4xLS45IDItMiAycy0yLS45LTItMiAuOS0yIDItMiAyIC45IDIgMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-6">
            <Sparkles className="w-8 h-8 text-emerald-300" />
            <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold text-white">
              Company Overview
            </span>
          </div>
          <h2 className="text-5xl font-bold mb-6 text-white leading-tight">
            True BDC<br />
            <span className="text-emerald-300">AI-Native BDC Platform</span>
          </h2>
          <p className="text-xl text-blue-100 leading-relaxed max-w-3xl font-light">
            An AI-native Business Development Center platform built to automate dealership communication — from CRM
            follow-up and service scheduling to real-time call coaching and internal performance analytics.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-400/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-400/30 to-transparent rounded-full blur-3xl" />
      </div>

      <GlassCard delay={0.1}>
        <h3 className="text-3xl font-bold text-white mb-6">Company Overview</h3>
        <p className="text-slate-300 leading-relaxed mb-6">
          True BDC is an AI-native Business Development Center platform built to automate dealership communication — from
          CRM follow-up and service scheduling to real-time call coaching and internal performance analytics.
        </p>
        <p className="text-slate-300 leading-relaxed mb-6">
          Instead of staffing large call centers, True BDC uses proprietary automation layers and modular AI tools to
          achieve the same results with a fraction of the overhead. The system's "brain," an Internal Operations AI,
          orchestrates CRM logic, voice handling, and predictive workload management — allowing managers and high-salary
          employees to focus purely on high-impact creative problem solving and strategy.
        </p>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <h4 className="font-bold text-emerald-400 mb-3">Key Innovation</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              True BDC transforms traditional dealership operations by replacing manual, labor-intensive processes with
              intelligent automation. This paradigm shift enables dealerships to scale operations without proportionally
              increasing headcount, dramatically improving margins while maintaining or enhancing customer experience quality.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <h4 className="font-bold text-blue-400 mb-3">Mission</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              To deliver a self-optimizing BDC ecosystem that blends automation and analytics, enabling lean, data-driven
              dealership operations that run 24/7 with minimal supervision. We aim to create an intelligent system that
              learns, adapts, and continuously improves dealership operations while providing unprecedented transparency
              into customer interactions, agent performance, and revenue opportunities.
            </p>
          </div>
        </div>
      </GlassCard>

      <GlassCard delay={0.2}>
        <h3 className="text-3xl font-bold text-white mb-6">Founder Execution Capability</h3>
        <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-emerald-500/10 border border-blue-500/20">
          <p className="text-slate-200 text-lg leading-relaxed mb-4 italic">
            "I rebuilt a BDC web app that another company spent over $1 million on — I replicated the same functionality
            in two weeks for $5,000, delivering a lighter, faster, and more efficient version."
          </p>
          <p className="text-slate-400 text-sm">
            This proven ability to execute fast, lean, and effectively underpins True BDC's confidence in completing the
            AI platform with limited capital and high-quality outsourced engineering.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="text-center p-6 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <p className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-2">
              99.5%
            </p>
            <p className="text-sm text-slate-400">Cost Reduction</p>
          </div>
          <div className="text-center p-6 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <p className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              2 Weeks
            </p>
            <p className="text-sm text-slate-400">Delivery Timeline</p>
          </div>
          <div className="text-center p-6 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <p className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Superior
            </p>
            <p className="text-sm text-slate-400">Performance</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function ModulesSection() {
  const modules = [
    {
      number: '1',
      title: 'CRM Automation & Follow-Up AI',
      icon: MessageSquare,
      gradient: 'from-blue-500 to-cyan-500',
      description: 'Generates personalized texts/emails using CRM merge codes (VinSolutions, eLead, DealerSocket). Sends credit-app & trade-in links; schedules appointments automatically. Handles long-term nurturing with adaptive tone and sentiment analysis.',
      details: 'This module integrates directly with major dealership CRM systems, automatically extracting customer data and generating contextually relevant communications. The AI analyzes customer interaction history, purchase patterns, and sentiment to craft personalized messages that feel human while maintaining brand consistency.',
    },
    {
      number: '2',
      title: 'Voice AI — Service Reception',
      icon: Phone,
      gradient: 'from-violet-500 to-purple-500',
      description: 'Natural-language voice bot answers inbound service calls. Provides pricing, hours, and appointment scheduling via Xtime/CDK APIs. Escalates to live agents for complex or sensitive requests.',
      details: 'Powered by advanced speech recognition and natural language processing, this voice AI handles routine service inquiries with human-like conversation flow. It understands context, can handle interruptions, and seamlessly transfers to human agents when necessary, ensuring no customer inquiry goes unanswered.',
    },
    {
      number: '3',
      title: 'After-Hours AI (Response Layer)',
      icon: Clock,
      gradient: 'from-emerald-500 to-teal-500',
      description: 'Responds instantly to new leads after business hours via text/email/chat. Books test drives or service slots, logs results into the CRM, and alerts staff the next morning.',
      details: 'Never miss a lead again. This AI responds within seconds to inquiries received outside business hours, capturing hot leads when competitors are closed. It qualifies prospects, schedules appointments, and provides detailed handoff notes to sales staff for morning follow-up.',
    },
    {
      number: '4',
      title: 'Live Call Evaluation & Coaching ("AI Whisperer")',
      icon: Users,
      gradient: 'from-orange-500 to-pink-500',
      description: 'Monitors live calls through RingCentral streaming. Detects objections ("just looking," "price," "already bought") and gives on-screen word-track suggestions. Generates call summaries, sentiment scores, and QA feedback for agent coaching.',
      details: 'Real-time call analysis that acts as a digital coach for every agent. The system listens to live conversations, identifies objection patterns, and provides instant, context-aware suggestions to help agents overcome obstacles and close more deals. Post-call analytics identify coaching opportunities and track improvement over time.',
    },
    {
      number: '5',
      title: 'Internal AI Operations Manager',
      icon: BarChart3,
      gradient: 'from-fuchsia-500 to-pink-500',
      description: 'Proprietary internal engine analyzing CRM + call + performance data. Predicts workloads, reallocates agents, and surfaces coaching or efficiency opportunities. Acts as a digital operations supervisor — improving utilization and reducing bottlenecks.',
      details: 'The brain of the operation. This AI continuously analyzes operational data to optimize resource allocation, predict busy periods, and identify inefficiencies. It proactively suggests agent reassignments, highlights training needs, and ensures maximum productivity across the entire BDC operation.',
    },
    {
      number: '6',
      title: 'AI Knowledge Chatbot ("BDC Brain")',
      icon: Brain,
      gradient: 'from-blue-500 to-violet-500',
      description: 'Internal chatbot trained on True BDC\'s own automotive "Wikipedia." Agents can ask: "What\'s the word track for \'I\'m just looking\'?" or "How long for a CR-V brake job?" Provides instant, accurate answers from scripts, SOPs, and dealership data.',
      details: 'An always-available knowledge base that agents can query in natural language. Trained on dealership-specific procedures, pricing, inventory, and best practices, it provides instant, accurate answers to any question—eliminating the need to search through manuals or wait for manager assistance.',
    },
    {
      number: '7',
      title: 'AI Role-Play Trainer ("Virtual Customer")',
      icon: Target,
      gradient: 'from-emerald-500 to-green-500',
      description: 'Training simulator for agents to practice with AI-driven customer personas. Scores tone, empathy, and objection handling; suggests improved phrasing. Reduces onboarding time and standardizes communication quality across all rooftops.',
      details: 'Interactive training that adapts to agent skill level. The AI generates realistic customer scenarios with varying difficulty levels, personality types, and objections. It provides detailed feedback on communication effectiveness, helping new agents ramp up faster and experienced agents refine their skills continuously.',
    },
  ];

  return (
    <div className="space-y-12 animate-slideUp">
      <div className="flex items-center space-x-6 mb-8">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl blur-xl opacity-50" />
          <div className="relative p-5 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-2xl shadow-2xl">
            <Brain className="w-10 h-10 text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">Core AI Modules</h2>
          <p className="text-slate-400 text-lg">Seven powerful AI components working in harmony</p>
        </div>
      </div>

      <GlassCard delay={0.1}>
        <p className="text-slate-300 leading-relaxed mb-6">
          Each module is designed to work independently while seamlessly integrating with the others, creating a
          comprehensive AI-powered BDC ecosystem that handles everything from initial lead contact to ongoing customer
          relationship management.
        </p>
      </GlassCard>

      <div className="space-y-6">
        {modules.map((module, index) => {
          const Icon = module.icon;
          return (
            <GlassCard key={index} delay={0.1 + index * 0.05}>
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className={`relative w-16 h-16 bg-gradient-to-r ${module.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-slate-900 border-2 border-slate-700 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">{module.number}</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">{module.title}</h3>
                  <p className="text-slate-300 leading-relaxed mb-4">{module.description}</p>
                  <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                    <p className="text-sm text-slate-400 leading-relaxed">{module.details}</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard delay={0.5}>
        <h3 className="text-2xl font-bold text-white mb-4">Integrated Architecture</h3>
        <p className="text-slate-300 leading-relaxed">
          All seven modules share a common data layer and communicate through standardized APIs, enabling seamless
          information flow and coordinated actions. When a customer interacts with any module, that context is immediately
          available to all other modules, ensuring consistent, personalized experiences across all touchpoints.
        </p>
        <p className="text-slate-300 leading-relaxed mt-4">
          This integrated approach eliminates data silos, reduces redundant work, and ensures that every customer
          interaction builds on previous conversations—whether handled by AI or human agents.
        </p>
      </GlassCard>
    </div>
  );
}

function AdvantagesSection() {
  const advantages = [
    {
      title: 'Scalable Architecture',
      icon: Server,
      gradient: 'from-blue-500 to-cyan-500',
      description: 'Modular AI components integrate seamlessly with major CRMs and schedulers.',
      details: 'Built on cloud-native microservices architecture, True BDC can scale from single-location dealerships to multi-rooftop enterprise operations without architectural changes. Each component scales independently based on demand, ensuring optimal resource utilization and cost efficiency.',
    },
    {
      title: '24/7 Coverage',
      icon: Clock,
      gradient: 'from-violet-500 to-purple-500',
      description: 'AI never misses a lead or call, ensuring constant dealership engagement.',
      details: 'With AI-powered systems handling inquiries around the clock, dealerships capture every opportunity—even when human staff are unavailable. This continuous availability dramatically increases lead capture rates and improves customer satisfaction by providing instant responses regardless of time or day.',
    },
    {
      title: 'Data-Driven Workforce Optimization',
      icon: BarChart3,
      gradient: 'from-emerald-500 to-teal-500',
      description: 'Internal AI dynamically reallocates resources for peak ROI.',
      details: 'Advanced analytics and machine learning models continuously analyze operational patterns to predict busy periods, identify skill gaps, and optimize agent assignments. This data-driven approach ensures the right people are in the right roles at the right times, maximizing both employee productivity and customer satisfaction.',
    },
    {
      title: 'High Margins & Low Overhead',
      icon: DollarSign,
      gradient: 'from-orange-500 to-pink-500',
      description: 'Automation dramatically reduces cost per lead while improving conversion.',
      details: 'By automating routine tasks and optimizing operations, True BDC reduces the staff-to-volume ratio by up to 70% compared to traditional BDCs. Lower labor costs combined with higher conversion rates through consistent, data-driven customer interactions result in significantly improved profit margins.',
    },
    {
      title: 'Operational Leverage',
      icon: Zap,
      gradient: 'from-fuchsia-500 to-pink-500',
      description: 'Removes bottlenecks for high-salary employees, freeing them to focus on creative problem-solving, strategic planning, and innovation.',
      details: 'By handling routine, repetitive tasks, AI frees managers and senior staff to focus on high-value activities: developing strategy, coaching team members, building customer relationships, and driving innovation. This shift from operational fire-fighting to strategic thinking transforms the entire organization.',
    },
  ];

  return (
    <div className="space-y-12 animate-slideUp">
      <div className="flex items-center space-x-6 mb-8">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur-xl opacity-50" />
          <div className="relative p-5 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl shadow-2xl">
            <Zap className="w-10 h-10 text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">System Advantages</h2>
          <p className="text-slate-400 text-lg">Why True BDC is the future of dealership operations</p>
        </div>
      </div>

      <GlassCard delay={0.1}>
        <p className="text-slate-300 leading-relaxed">
          True BDC's comprehensive approach delivers measurable improvements across every aspect of BDC operations—from
          cost reduction and efficiency gains to enhanced customer experience and revenue growth.
        </p>
      </GlassCard>

      <div className="space-y-6">
        {advantages.map((advantage, index) => {
          const Icon = advantage.icon;
          return (
            <GlassCard key={index} delay={0.1 + index * 0.05}>
              <div className="flex items-start space-x-6">
                <div className={`p-4 bg-gradient-to-r ${advantage.gradient} rounded-2xl shadow-lg flex-shrink-0`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">{advantage.title}</h3>
                  <p className="text-slate-300 leading-relaxed mb-4">{advantage.description}</p>
                  <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                    <p className="text-sm text-slate-400 leading-relaxed">{advantage.details}</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard delay={0.5}>
        <h3 className="text-3xl font-bold text-white mb-8 text-center">Competitive Edge</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-red-400 mb-4">Traditional BDC Challenges</h4>
            {[
              'High labor costs with variable quality',
              'Limited hours and coverage gaps',
              'Inconsistent customer experience',
              'Manual data entry and reporting',
              'Long training periods and high turnover',
            ].map((item, idx) => (
              <div key={idx} className="flex items-start space-x-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                <span className="text-red-400 font-bold">✗</span>
                <span className="text-slate-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-emerald-400 mb-4">True BDC Solutions</h4>
            {[
              'Automated operations with consistent excellence',
              '24/7 availability without additional cost',
              'Personalized, data-driven interactions',
              'Automatic CRM updates and analytics',
              'Instant onboarding for new dealerships',
            ].map((item, idx) => (
              <div key={idx} className="flex items-start space-x-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function RoadmapSection() {
  const phases = [
    {
      phase: 'Phase 1',
      month: 'Month 1',
      title: 'CRM AI Automation MVP',
      description: 'AI follow-up via VinSolutions/eLead; CRM merge logic.',
      details: 'Foundation phase establishing core CRM integrations and basic automation workflows. Includes API connections, data mapping, and initial AI-powered message generation with A/B testing framework.',
    },
    {
      phase: 'Phase 2',
      month: 'Month 2–3',
      title: 'Voice AI + After-Hours Layer',
      description: 'Twilio/Whisper/ElevenLabs; Xtime/CDK scheduler; escalation routing.',
      details: 'Implementation of voice recognition and synthesis systems with natural conversation flows. Integration with dealership scheduling systems and intelligent routing logic for seamless human agent escalation.',
    },
    {
      phase: 'Phase 3',
      month: 'Month 4',
      title: 'Knowledge Chatbot ("BDC Brain")',
      description: 'Internal automotive wiki chatbot for agent queries.',
      details: 'Development of comprehensive knowledge base with natural language query interface. Includes training data compilation, embedding generation, and semantic search implementation for instant, accurate responses.',
    },
    {
      phase: 'Phase 4',
      month: 'Month 5',
      title: 'Role-Play Trainer',
      description: 'AI customer personas for onboarding and training.',
      details: 'Interactive training system with adaptive difficulty and personalized feedback. Includes persona generation, conversation simulation, performance scoring, and skills gap analysis for targeted coaching.',
    },
    {
      phase: 'Phase 5',
      month: 'Month 6–7',
      title: 'Operations AI Prototype',
      description: 'Predictive performance analytics and agent optimization.',
      details: 'Advanced analytics engine processing operational data for insights and predictions. Includes machine learning models for workload forecasting, resource optimization, and automated recommendations for operational improvements.',
    },
    {
      phase: 'Phase 6',
      month: 'Month 8',
      title: 'Consolidation & Optimization',
      description: 'Unified internal console; security and QA audit.',
      details: 'Integration of all modules into cohesive platform with unified dashboard. Comprehensive security audit, performance optimization, documentation completion, and final quality assurance before production deployment.',
    },
  ];

  return (
    <div className="space-y-12 animate-slideUp">
      <div className="flex items-center space-x-6 mb-8">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500 rounded-2xl blur-xl opacity-50" />
          <div className="relative p-5 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl shadow-2xl">
            <Calendar className="w-10 h-10 text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">12-Month Roadmap</h2>
          <p className="text-slate-400 text-lg">Condensed for outsourced execution</p>
        </div>
      </div>

      <GlassCard delay={0.1}>
        <h3 className="text-2xl font-bold text-white mb-4">Accelerated Development Strategy</h3>
        <p className="text-slate-300 leading-relaxed mb-4">
          A phased approach that delivers incremental value while building toward the complete platform. Each phase
          produces working software that can be tested and refined based on real-world usage.
        </p>
        <p className="text-slate-300 leading-relaxed">
          Because many tools can be adapted from existing frameworks (Twilio Voice, OpenAI/Claude APIs, Whisper,
          ElevenLabs, React dashboards, etc.), this roadmap can be compressed to 6–8 months depending on the
          availability of prebuilt components and API integrations.
        </p>
      </GlassCard>

      <div className="grid md:grid-cols-2 gap-6">
        {phases.map((phase, index) => (
          <GlassCard key={index} delay={0.1 + index * 0.05}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-bold text-violet-400">{phase.phase}</p>
                <p className="text-xs text-slate-500">{phase.month}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-500 rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-white">{index + 1}</span>
              </div>
            </div>
            <h4 className="text-xl font-bold text-white mb-3">{phase.title}</h4>
            <p className="text-slate-300 text-sm mb-4">{phase.description}</p>
            <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
              <p className="text-xs text-slate-400 leading-relaxed">{phase.details}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard delay={0.5}>
        <h3 className="text-2xl font-bold text-white mb-4">Potential Acceleration</h3>
        <p className="text-slate-300 leading-relaxed">
          If multiple off-the-shelf APIs (e.g., GPT Assistants, Deepgram, Supabase Vector DBs, Retell Voice, etc.)
          are leveraged, the core product could feasibly be production-ready in 4–6 months.
        </p>
        <p className="text-slate-300 leading-relaxed mt-4">
          This acceleration is achievable because we're not reinventing foundational technologies. Instead, we're
          orchestrating best-in-class services into a unified platform optimized for automotive BDC operations. The
          engineering effort focuses on integration, workflow design, and dealership-specific features rather than
          building AI infrastructure from scratch.
        </p>
      </GlassCard>
    </div>
  );
}

function BudgetSection() {
  return (
    <div className="space-y-12 animate-slideUp">
      <div className="flex items-center space-x-6 mb-8">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur-xl opacity-50" />
          <div className="relative p-5 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl shadow-2xl">
            <DollarSign className="w-10 h-10 text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">Lean Development Model</h2>
          <p className="text-slate-400 text-lg">High-caliber global talent at startup-level costs</p>
        </div>
      </div>

      <GlassCard delay={0.1}>
        <p className="text-slate-300 leading-relaxed mb-6">
          By leveraging the global talent marketplace and focusing on specialized contractors for each component, True BDC
          achieves enterprise-grade development quality at a fraction of traditional costs.
        </p>
      </GlassCard>

      <GlassCard delay={0.2}>
        <h3 className="text-3xl font-bold text-white mb-8">Developer Costs</h3>
        <p className="text-slate-400 mb-6">Estimated monthly rates for outsourced specialist contractors</p>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-sm font-bold text-slate-400">Role</th>
                <th className="text-right py-3 px-4 text-sm font-bold text-slate-400">Monthly Rate</th>
                <th className="text-right py-3 px-4 text-sm font-bold text-slate-400">Duration</th>
                <th className="text-right py-3 px-4 text-sm font-bold text-slate-400">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {[
                { role: 'Lead AI Developer / Full-Stack (LLM + Backend)', rate: '$6,000', duration: '6 mo', subtotal: '$36,000' },
                { role: 'Data Engineer (RAG, ETL, Analytics)', rate: '$4,500', duration: '5 mo', subtotal: '$22,500' },
                { role: 'Voice Developer (Twilio/RTC)', rate: '$4,000', duration: '3 mo', subtotal: '$12,000' },
                { role: 'Frontend Developer (React/Tailwind)', rate: '$3,000', duration: '4 mo', subtotal: '$12,000' },
                { role: 'Project Manager / QA (part-time)', rate: '$2,000', duration: '6 mo', subtotal: '$12,000' },
                { role: 'Security & Compliance Audit (contract)', rate: '—', duration: '1x', subtotal: '$4,000' },
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 text-sm text-slate-300">{row.role}</td>
                  <td className="py-3 px-4 text-sm text-slate-400 text-right">{row.rate}</td>
                  <td className="py-3 px-4 text-sm text-slate-400 text-right">{row.duration}</td>
                  <td className="py-3 px-4 text-sm text-white text-right font-bold">{row.subtotal}</td>
                </tr>
              ))}
              <tr className="bg-emerald-500/10 border-t-2 border-emerald-500">
                <td className="py-4 px-4 text-sm font-bold text-white" colSpan={3}>Total Developer Subtotal:</td>
                <td className="py-4 px-4 text-lg font-bold text-emerald-400 text-right">$98,500</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 mt-4">
          (Rates reflect high-caliber Upwork contractors or regional engineering talent from Eastern Europe, South America, or Southeast Asia.)
        </p>
      </GlassCard>

      <GlassCard delay={0.3}>
        <h3 className="text-3xl font-bold text-white mb-6">Why This Model Works</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Specialist Over Generalist',
              desc: 'Each contractor focuses on their area of expertise—LLM integration, voice AI, frontend development, etc. This specialization produces better results faster than hiring generalists who must learn multiple domains.',
            },
            {
              title: 'Parallel Development',
              desc: 'Multiple contractors work simultaneously on different modules. Clear API contracts enable independent development and testing, compressing what would be sequential work into parallel streams.',
            },
            {
              title: 'Cost Efficiency',
              desc: 'Offshore and nearshore contractors deliver the same quality as US-based developers at 40-60% lower rates. By carefully vetting talent and providing clear requirements, we maintain quality while controlling costs.',
            },
            {
              title: 'Flexible Engagement',
              desc: 'Contractors are engaged only for the duration needed for their specific module. No long-term employment commitments or overhead costs—just focused, results-driven development work.',
            },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <h4 className="font-bold text-emerald-400 mb-3">{item.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard delay={0.4}>
        <h3 className="text-3xl font-bold text-white mb-8 text-center">Total Estimated Year-1 Budget</h3>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
            <p className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3">
              $98,500
            </p>
            <p className="text-sm text-slate-400 font-medium">Developer Costs</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20">
            <p className="text-5xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent mb-3">
              $22,300
            </p>
            <p className="text-sm text-slate-400 font-medium">Software / APIs / Tools</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
            <p className="text-5xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-3">
              $29,000
            </p>
            <p className="text-sm text-slate-400 font-medium">Compute (Hybrid)</p>
          </div>
        </div>
        <div className="text-center p-10 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 shadow-2xl">
          <p className="text-white text-lg mb-3">Total 12-Month (All-In)</p>
          <p className="text-6xl font-bold text-white mb-4">~$150K</p>
          <p className="text-emerald-100 text-sm">Compressed Build Window: 4–8 months</p>
        </div>
      </GlassCard>

      <GlassCard delay={0.5}>
        <h3 className="text-3xl font-bold text-white mb-8 text-center">Why This Works</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: CheckCircle2,
              title: 'Proven founder execution',
              desc: 'Fast, lean, and technically capable. Demonstrated track record of delivering complex software projects at a fraction of typical costs. The founder\'s ability to execute rapidly while maintaining quality provides confidence in meeting aggressive timelines and budget constraints.',
              gradient: 'from-blue-500 to-cyan-500',
            },
            {
              icon: Cpu,
              title: 'Modular design',
              desc: 'Lets multiple contractors work in parallel. Well-defined module boundaries and API contracts enable independent development streams. This architectural approach allows simultaneous progress on multiple fronts, dramatically compressing overall development timelines.',
              gradient: 'from-violet-500 to-purple-500',
            },
            {
              icon: Rocket,
              title: 'Mature APIs',
              desc: 'Uses OpenAI, Twilio, Xtime, Supabase to minimize ground-up development. Rather than building AI infrastructure from scratch, True BDC orchestrates best-in-class APIs into a unified platform. This approach leverages billions in R&D investment by tech giants.',
              gradient: 'from-emerald-500 to-teal-500',
            },
            {
              icon: DollarSign,
              title: 'Startup-level burn',
              desc: 'Builds enterprise-grade infrastructure with minimal cost. By combining offshore talent, open-source tools, and modern cloud infrastructure, True BDC achieves enterprise quality at startup costs. This lean approach ensures runway stretches further while delivering professional-grade results.',
              gradient: 'from-orange-500 to-pink-500',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-start space-x-6 p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-all">
                <div className={`p-3 bg-gradient-to-r ${item.gradient} rounded-2xl shadow-lg flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}

function GlassCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div
      className="p-8 rounded-3xl bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 shadow-2xl hover:border-slate-700/50 transition-all animate-fadeIn"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export default App;
