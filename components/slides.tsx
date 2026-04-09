import React, { useEffect, useState } from 'react';
import mermaid from 'mermaid';
import { 
  ShieldCheck, 
  FileText, 
  Database, 
  Server, 
  Globe, 
  Users, 
  Briefcase, 
  Lock, 
  CheckCircle, 
  AlertTriangle,
  ArrowRight,
  Cpu,
  Layers,
  Search,
  Code
} from 'lucide-react';

// --- Components Helpers ---

const Card = ({ children, delay = 0, className = "" }: React.PropsWithChildren<{ delay?: number; className?: string }>) => (
  <div 
    data-aos="fade-up" 
    data-aos-delay={delay}
    className={`bg-nevn-card backdrop-blur-md border border-slate-700 p-6 rounded-2xl shadow-xl hover:border-blue-500/50 transition-colors duration-300 ${className}`}
  >
    {children}
  </div>
);

const GradientText = ({ children }: React.PropsWithChildren<{}>) => (
  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 font-bold">
    {children}
  </span>
);

const MermaidChart = ({ chart }: { chart: string }) => {
  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'dark',
      securityLevel: 'loose',
      fontFamily: 'Inter',
      themeVariables: {
        darkMode: true,
        background: '#0f172a',
        primaryColor: '#3b82f6',
        secondaryColor: '#1e293b',
        tertiaryColor: '#0f172a',
        lineColor: '#94a3b8',
        textColor: '#e2e8f0',
        mainBkg: '#1e293b',
        nodeBorder: '#3b82f6'
      }
    });
    
    // Slight delay to ensure DOM is ready for AOS transitions if needed, 
    // though run() usually handles existing elements.
    mermaid.run({
        querySelector: '.mermaid'
    });
  }, [chart]);

  return <div className="mermaid flex justify-center w-full">{chart}</div>;
};

// --- Slides ---

export const HeroSlide = () => (
  <div className="text-center flex flex-col items-center">
    <div data-aos="fade-down" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-300 mb-6 text-sm font-semibold tracking-wider uppercase">
      <ShieldCheck size={16} /> Official Government Project
    </div>
    
    <h1 data-aos="fade-up" className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
      National Employment <br/>
      <GradientText>Verification Network</GradientText>
    </h1>
    
    <p data-aos="fade-up" data-aos-delay="200" className="text-xl md:text-2xl text-slate-400 max-w-3xl mb-8">
      “Trust Through Transparency — Verifying the Future of Employment.”
    </p>
    
    <p data-aos="fade-up" data-aos-delay="300" className="text-slate-500 max-w-2xl mb-10 leading-relaxed">
      A government-grade, blockchain-powered verification system that prevents fraudulent companies, fake job postings, and forged offer letters. NEVN provides tamper-proof employment verification.
    </p>

    <div className="flex gap-4 mb-16" data-aos="zoom-in" data-aos-delay="400">
      <button onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full font-bold text-white shadow-lg shadow-blue-500/25 hover:scale-105 transition-transform flex items-center gap-2">
        Explore Verification Flow <ArrowRight size={20} />
      </button>
      <button onClick={() => document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-slate-800/50 border border-slate-600 rounded-full font-bold text-slate-200 hover:bg-slate-800 transition-colors">
        View Architecture
      </button>
    </div>

    {/* Mini Infographic */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl opacity-80 border-t border-slate-800 pt-8">
      <div data-aos="fade-right" data-aos-delay="600" data-aos-offset="0" className="flex flex-col items-center gap-2">
        <Briefcase className="text-blue-400" />
        <span className="text-sm font-semibold">1. Employer Registers</span>
      </div>
      <div data-aos="fade-up" data-aos-delay="700" data-aos-offset="0" className="flex flex-col items-center gap-2">
        <FileText className="text-blue-400" />
        <span className="text-sm font-semibold">2. Offer Issued</span>
      </div>
      <div data-aos="fade-left" data-aos-delay="800" data-aos-offset="0" className="flex flex-col items-center gap-2">
        <CheckCircle className="text-green-400" />
        <span className="text-sm font-semibold">3. Candidate Verifies</span>
      </div>
    </div>
  </div>
);

export const ProblemSlide = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
    <div className="order-2 lg:order-1">
      <h2 data-aos="fade-down" className="text-4xl font-bold mb-8">
        The Problem: <span className="text-red-400">Rising Job Scams</span> & Broken Systems
      </h2>
      
      <div className="space-y-6">
        {[
          "Fake companies posting jobs to harvest data",
          "Forged offer letters & identity spoofed HRs",
          "No centralized or trustworthy verification system",
          "Job seekers cannot validate document authenticity",
          "Existing portals rely on weak, centralized databases"
        ].map((item, idx) => (
          <div key={idx} data-aos="fade-right" data-aos-delay={idx * 100} className="flex items-start gap-4">
            <div className="min-w-6 mt-1 text-red-500"><AlertTriangle size={20} /></div>
            <p className="text-lg text-slate-300">{item}</p>
          </div>
        ))}
      </div>

      <div data-aos="fade-up" data-aos-delay="600" className="mt-8 p-6 bg-red-900/10 border border-red-900/30 rounded-xl">
        <p className="text-slate-400 italic">
          “Employment fraud affects millions. Fake offers and manipulated hiring data create financial loss and distrust. We lack transparency.”
        </p>
      </div>
    </div>

    <div className="order-1 lg:order-2 relative h-[400px] w-full flex items-center justify-center" data-aos="fade-left">
      {/* Visual representation of chaos */}
      <div className="relative w-full h-full bg-slate-800/30 rounded-3xl border border-slate-700/50 p-8 overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute top-10 left-10 bg-slate-700 p-4 rounded shadow-lg transform -rotate-6 opacity-50">
          <FileText className="text-red-400 mb-2" />
          <div className="h-2 w-20 bg-slate-500 rounded mb-1"></div>
          <div className="h-2 w-12 bg-slate-500 rounded"></div>
        </div>
        <div className="absolute bottom-20 right-10 bg-slate-700 p-4 rounded shadow-lg transform rotate-12 opacity-50">
          <Users className="text-red-400 mb-2" />
          <div className="h-2 w-16 bg-slate-500 rounded mb-1"></div>
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-10">
          <Database size={64} className="text-slate-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-500">Siloed & Unverified Data</h3>
        </div>
        <div className="absolute w-full h-full bg-gradient-to-t from-nevn-dark via-transparent to-transparent"></div>
      </div>
    </div>
  </div>
);

export const SolutionSlide = () => (
  <div className="flex flex-col h-full justify-center">
    <div className="text-center mb-16">
      <h2 data-aos="fade-up" className="text-4xl font-bold mb-4">
        Our Solution: A <GradientText>Decentralized</GradientText> Network
      </h2>
      <p data-aos="fade-up" data-aos-delay="100" className="text-slate-400 max-w-2xl mx-auto">
        NEVN uses Hyperledger Fabric to create a shared, tamper-proof ledger. This ensures trust without relying on a single centralized authority.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <Card delay={200}>
        <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-6 text-blue-400">
          <ShieldCheck size={28} />
        </div>
        <h3 className="text-xl font-bold mb-3">Blockchain Verification</h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          Immutable onboarding for employers. Once a company is verified on-chain, their identity cannot be spoofed.
        </p>
      </Card>

      <Card delay={300}>
        <div className="h-12 w-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-6 text-purple-400">
          <Lock size={28} />
        </div>
        <h3 className="text-xl font-bold mb-3">Offer Hashing</h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          Every offer letter is hashed and stored. Job seekers can instantly verify the document against the blockchain record.
        </p>
      </Card>

      <Card delay={400}>
        <div className="h-12 w-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-6 text-cyan-400">
          <Globe size={28} />
        </div>
        <h3 className="text-xl font-bold mb-3">Shared Ledger</h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          A consortium network involving Government, Employers, and Job Platforms. No single point of failure.
        </p>
      </Card>
    </div>

    <div data-aos="fade-up" data-aos-delay="600" className="mt-16 flex items-center justify-center gap-4 text-slate-500 text-sm font-mono">
      <div className="px-4 py-2 border border-slate-700 rounded bg-slate-900">Document</div>
      <ArrowRight size={16} />
      <div className="px-4 py-2 border border-blue-500/50 rounded bg-blue-900/20 text-blue-300">Blockchain Hash</div>
      <ArrowRight size={16} />
      <div className="px-4 py-2 border border-green-500/50 rounded bg-green-900/20 text-green-300">Verified Hire</div>
    </div>
  </div>
);

export const FlowSlide = () => (
  <div className="w-full">
    <h2 data-aos="fade-down" className="text-4xl font-bold mb-12 text-center">
      How NEVN Works: <GradientText>End-to-End Flow</GradientText>
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
      {/* Connector Line (Desktop) */}
      <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800 -z-10 transform translate-y-4"></div>

      {/* Step 1 */}
      <div data-aos="fade-up" data-aos-delay="100" className="relative group">
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-slate-900 border border-slate-700 px-3 py-1 rounded-full text-xs font-bold text-slate-400 z-10">STEP 1</div>
        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl hover:bg-slate-800 transition-colors">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-blue-400">Employer Registration</h3>
            <Briefcase size={20} className="text-slate-500" />
          </div>
          <div className="bg-slate-950 p-4 rounded border border-slate-800 font-mono text-xs text-slate-400 mb-3">
            <div className="text-green-500">✓ Upload Certs</div>
            <div className="text-green-500">✓ Govt Check</div>
            <div className="animate-pulse text-blue-400">→ Mint Identity</div>
          </div>
          <p className="text-sm text-slate-400">Company submits docs. System validates and creates an immutable identity record.</p>
        </div>
      </div>

      {/* Step 2 */}
      <div data-aos="fade-up" data-aos-delay="300" className="relative group">
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-slate-900 border border-slate-700 px-3 py-1 rounded-full text-xs font-bold text-slate-400 z-10">STEP 2</div>
        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl hover:bg-slate-800 transition-colors">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-purple-400">Offer Issuance</h3>
            <FileText size={20} className="text-slate-500" />
          </div>
          <div className="bg-slate-950 p-4 rounded border border-slate-800 font-mono text-xs text-slate-400 mb-3">
            <div className="flex justify-between">
              <span>Offer ID:</span>
              <span className="text-white">#9X29A...</span>
            </div>
            <div className="flex justify-between mt-1">
              <span>Status:</span>
              <span className="text-yellow-500">Pending</span>
            </div>
            <div className="mt-2 text-purple-400 text-center border-t border-slate-800 pt-1">
              Hash Stored On-Chain
            </div>
          </div>
          <p className="text-sm text-slate-400">Employer generates offer. A cryptographic hash is stored on the ledger instantly.</p>
        </div>
      </div>

      {/* Step 3 */}
      <div data-aos="fade-up" data-aos-delay="500" className="relative group">
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-slate-900 border border-slate-700 px-3 py-1 rounded-full text-xs font-bold text-slate-400 z-10">STEP 3</div>
        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl hover:bg-slate-800 transition-colors">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-green-400">Candidate Verify</h3>
            <Search size={20} className="text-slate-500" />
          </div>
          <div className="bg-slate-950 p-4 rounded border border-slate-800 font-mono text-xs text-slate-400 mb-3">
             <div className="flex gap-2 items-center bg-white/5 p-2 rounded mb-2">
                <span className="text-slate-500">ID:</span> #9X29A...
             </div>
             <div className="bg-green-500/20 text-green-400 text-center py-1 rounded font-bold flex justify-center items-center gap-2">
               <CheckCircle size={12} /> AUTHENTIC
             </div>
          </div>
          <p className="text-sm text-slate-400">Candidate inputs Offer ID. NEVN compares hash against blockchain to verify.</p>
        </div>
      </div>
    </div>
  </div>
);

export const TechSlide = () => (
  <div className="w-full h-full flex flex-col justify-center">
    <div className="text-center mb-8">
      <h2 data-aos="fade-down" className="text-3xl md:text-4xl font-bold mb-2">
        How NEVN Works <span className="text-slate-400">Under the Hood</span>
      </h2>
      <p data-aos="fade-up" className="text-slate-400 max-w-3xl mx-auto text-sm md:text-base">
        NEVN uses a hybrid on-chain + off-chain architecture built for trust, scalability, and tamper-proof verification.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full max-h-[70vh]">
      {/* Left: Explanation */}
      <div className="space-y-6" data-aos="fade-right">
        <div className="flex gap-4">
          <div className="mt-1 p-2 bg-blue-900/30 rounded-lg h-fit text-blue-400"><Globe size={20} /></div>
          <div>
            <h3 className="font-bold text-lg text-blue-200">Frontend Portals</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Allow employers to submit details and candidates to verify offer letters instantly.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
           <div className="mt-1 p-2 bg-purple-900/30 rounded-lg h-fit text-purple-400"><Server size={20} /></div>
           <div>
            <h3 className="font-bold text-lg text-purple-200">Backend/API Gateway</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Validates inputs, processes documents, generates hashes, and bridges the blockchain.
            </p>
           </div>
        </div>

        <div className="flex gap-4">
           <div className="mt-1 p-2 bg-cyan-900/30 rounded-lg h-fit text-cyan-400"><Layers size={20} /></div>
           <div>
            <h3 className="font-bold text-lg text-cyan-200">Hyperledger Fabric Network</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              The trusted ledger where employer verification states and offer-letter hashes are immutably stored.
            </p>
           </div>
        </div>

        <div className="flex gap-4">
           <div className="mt-1 p-2 bg-slate-800 rounded-lg h-fit text-slate-400"><Database size={20} /></div>
           <div>
            <h3 className="font-bold text-lg text-slate-300">Off-Chain Databases</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Store large, mutable data such as profiles, KYC docs, and logs. Only critical trust data goes on-chain.
            </p>
           </div>
        </div>
      </div>

      {/* Right: Diagram */}
      <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 shadow-2xl h-full overflow-hidden flex items-center justify-center" data-aos="fade-left">
         <MermaidChart chart={`
flowchart TD
    %% Frontend Layer
    A1[Employer Portal] --> B
    A2[Candidate Portal] --> B
    A3[Authority Portal] --> B

    %% Backend Layer
    B[API Gateway / Backend Services] -->|Validate Inputs| D[(Off-Chain DB & Storage)]
    B -->|Store Offer Letter| D
    B -->|Write/Query Hash| C[(Hyperledger Fabric Network)]

    %% Blockchain Logic
    C --> CH[Chaincode:\n- Employer Verification\n- Offer Hash Registry]

    %% Peers
    CH --> P1[(Govt Peer)]
    CH --> P2[(Employer Peer)]
    CH --> P3[(Platform Peer)]

    %% Verification Flow
    A2 -.->|Submit Offer ID| B
    B -.->|Return Result| A2
         `} />
      </div>
    </div>
  </div>
);

export const ImpactSlide = () => (
  <div className="text-center">
    <h2 data-aos="fade-down" className="text-4xl font-bold mb-16">
      Impact & Social <GradientText>Advantages</GradientText>
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div data-aos="fade-up" data-aos-delay="100" className="p-8 rounded-2xl bg-gradient-to-b from-blue-900/20 to-transparent border border-blue-800/30">
        <ShieldCheck size={48} className="text-blue-400 mx-auto mb-6" />
        <h3 className="text-2xl font-bold mb-4">Fraud Reduction</h3>
        <p className="text-slate-400">Eliminates fake companies and forged offer letters, saving candidates from financial and career loss.</p>
      </div>

      <div data-aos="fade-up" data-aos-delay="300" className="p-8 rounded-2xl bg-gradient-to-b from-cyan-900/20 to-transparent border border-cyan-800/30">
        <Users size={48} className="text-cyan-400 mx-auto mb-6" />
        <h3 className="text-2xl font-bold mb-4">Nationwide Trust</h3>
        <p className="text-slate-400">Creates a standardized trust framework for hiring that works across all states and industries.</p>
      </div>

      <div data-aos="fade-up" data-aos-delay="500" className="p-8 rounded-2xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-800/30">
        <Server size={48} className="text-purple-400 mx-auto mb-6" />
        <h3 className="text-2xl font-bold mb-4">Digital Infrastructure</h3>
        <p className="text-slate-400">Scalable, government-grade infrastructure supporting millions of companies and job seekers.</p>
      </div>
    </div>
    
    <div data-aos="fade-up" data-aos-delay="700" className="mt-12 text-lg text-slate-400 max-w-2xl mx-auto border-t border-slate-800 pt-8">
      "NEVN reduces employment scams, protects citizens, and builds a national standard for secure digital hiring."
    </div>
  </div>
);

export const TeamSlide = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 3);
    }, 2000); // 2 second cycle per card
    return () => clearInterval(interval);
  }, []);

  const teamMembers = [
    { 
      name: "Narendra Samanta", 
      role: "Blockchain Lead", 
      icon: <Layers size={40} />,
      color: "from-blue-500 to-indigo-600",
      delay: 0
    },
    { 
      name: "Padhiyar Dhiraj", 
      role: "Backend Architect", 
      icon: <Cpu size={40} />,
      color: "from-cyan-500 to-teal-600",
      delay: 200
    },
    { 
      name: "Priyansh Dabhi", 
      role: "Frontend Engineer", 
      icon: <Code size={40} />,
      color: "from-purple-500 to-pink-600",
      delay: 400
    }
  ];

  return (
    <div className="text-center flex flex-col items-center justify-center h-full relative">
      {/* Decorative background for this slide specifically */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <h2 data-aos="fade-down" className="text-5xl md:text-6xl font-extrabold mb-12 tracking-tight">
        Meet the <GradientText>Builders</GradientText>
      </h2>

      <div 
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 w-full max-w-6xl px-4"
      >
        {teamMembers.map((member, idx) => {
           const isActive = activeIndex === idx;
           return (
            <div 
              key={idx} 
              data-aos="fade-up" 
              data-aos-delay={member.delay} 
              className="h-full" // Wrapper to hold AOS animation and size, independent of internal transforms
            >
              <div
                className={`group relative bg-slate-900/40 backdrop-blur-xl border p-8 rounded-3xl flex flex-col items-center transition-all duration-700 cursor-default h-full
                  ${isActive 
                    ? 'scale-105 shadow-2xl shadow-blue-500/10 border-slate-600' 
                    : 'scale-100 border-slate-700/50'}
                `}
              >
                  {/* Hover Gradient Border Effect */}
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${member.color} transition-opacity duration-700 -z-10 blur-xl ${isActive ? 'opacity-10' : 'opacity-0'}`}></div>
                  
                  <div className={`w-24 h-24 mb-6 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white shadow-lg shadow-black/50 transition-transform duration-700 ${isActive ? 'scale-110' : 'scale-100'}`}>
                      {member.icon}
                  </div>
                  
                  <h3 className={`text-2xl font-bold mb-2 transition-colors duration-500 ${isActive ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300' : 'text-white'}`}>
                      {member.name}
                  </h3>
                  
                  <div className={`h-0.5 w-12 my-3 transition-colors duration-500 ${isActive ? 'bg-white/20' : 'bg-slate-700'}`}></div>
                  
                  <p className={`font-medium uppercase tracking-wider text-sm transition-colors duration-500 ${isActive ? 'text-blue-200' : 'text-slate-400'}`}>
                      {member.role}
                  </p>
              </div>
            </div>
          );
        })}
      </div>

      <div data-aos="zoom-in" data-aos-delay="600" className="relative group cursor-default">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-slate-900/80 border border-slate-700/50 px-10 py-8 rounded-2xl max-w-3xl backdrop-blur-sm">
          <p className="text-xl md:text-2xl font-light text-slate-300 leading-relaxed text-center">
            “Thank you! We’re building <span className="font-bold text-white">NEVN</span> to secure India’s employment ecosystem through <span className="text-blue-400 font-semibold">decentralized trust</span>.”
          </p>
        </div>
      </div>
      
      <footer className="mt-16 text-xs text-slate-600 font-mono uppercase tracking-widest">
        NEVN Project Presentation © {new Date().getFullYear()}
      </footer>
    </div>
  );
};