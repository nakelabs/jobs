import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Laptop,
  Mic,
  MicOff,
  MonitorX,
  Video,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PillarWordmark } from '../components/layout';
import { SoftwareSandbox } from '../components/vetting/SoftwareSandbox';
import { FinanceSandbox } from '../components/vetting/FinanceSandbox';
import { OperationsSandbox } from '../components/vetting/OperationsSandbox';
import { SalesSandbox } from '../components/vetting/SalesSandbox';

type VettingStep = 'precheck' | 'stage1_interview' | 'stage2_practical' | 'submitted';
type DomainKey = 'software' | 'finance' | 'operations' | 'sales';

const DOMAIN_META: Record<
  DomainKey,
  {
    name: string;
    practicalLabel: string;
    questions: Array<{ type: string; text: string }>;
  }
> = {
  software: {
    name: 'Software & Engineering',
    practicalLabel: '20m Live Coding & Debugging Sandbox',
    questions: [
      {
        type: 'CHARACTER & WORK ETHIC',
        text: 'Tell me about a time a production release went wrong under your watch. How did you take ownership and communicate with your team?',
      },
      {
        type: 'CV-ANCHORED DEEP DIVE',
        text: 'Looking at your recent work on settlement and API systems, what architectural trade-off did you make that you would revisit today?',
      },
      {
        type: 'DOMAIN SCENARIO FOLLOW-UP',
        text: 'If a payment webhook is delivered twice during a network retry storm, how do you guarantee idempotency at the database layer?',
      },
    ],
  },
  finance: {
    name: 'Finance & Accounting',
    practicalLabel: '20m Ledger & Reconciliation Audit',
    questions: [
      {
        type: 'CHARACTER & WORK ETHIC',
        text: 'Describe a situation where you spotted a reporting discrepancy right before a deadline. How did you handle pressure to sign off?',
      },
      {
        type: 'CV-ANCHORED DEEP DIVE',
        text: 'Walk me through your month-end close checklist for multi-currency reconciliations and statutory tax filings.',
      },
      {
        type: 'DOMAIN SCENARIO FOLLOW-UP',
        text: 'A vendor invoice shows 7.5% VAT calculated on top of a WHT-exempt line item. How do you book and correct the ledger entry?',
      },
    ],
  },
  operations: {
    name: 'Operations & Supply Chain',
    practicalLabel: '20m Dispatch & Inventory Triage',
    questions: [
      {
        type: 'CHARACTER & WORK ETHIC',
        text: 'Tell me about a time a critical supplier or fleet partner failed mid-shift. How did you keep operations moving?',
      },
      {
        type: 'CV-ANCHORED DEEP DIVE',
        text: 'In your past logistics role, how did you balance hub stockouts against rising last-mile delivery costs?',
      },
      {
        type: 'DOMAIN SCENARIO FOLLOW-UP',
        text: 'Two regional hubs are short by 40% while same-day cold-chain orders are pending. Walk me through your triage order.',
      },
    ],
  },
  sales: {
    name: 'Sales, Product & Growth',
    practicalLabel: '20m Pipeline & Funnel Audit',
    questions: [
      {
        type: 'CHARACTER & WORK ETHIC',
        text: 'Tell me about a quarter where your pipeline fell behind target. What did you change in your daily execution?',
      },
      {
        type: 'CV-ANCHORED DEEP DIVE',
        text: 'Walk me through the hardest enterprise deal you closed from cold discovery to signed contract.',
      },
      {
        type: 'DOMAIN SCENARIO FOLLOW-UP',
        text: 'A CFO tells you your solution is 20% pricier than a local competitor. How do you reframe the conversation on total cost?',
      },
    ],
  },
};

const WAVEFORM_BARS = [10, 22, 32, 16, 36, 24, 14, 28, 20, 12, 30, 18, 10, 24, 14];

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VettingRoomPage() {
  const { domain } = useParams<{ domain: string }>();
  const navigate = useNavigate();
  const { user, markVettingVerified } = useAuth();

  const normalizedDomain: DomainKey =
    domain === 'finance' || domain === 'operations' || domain === 'sales'
      ? domain
      : domain === 'growth'
        ? 'sales'
        : 'software';

  const meta = DOMAIN_META[normalizedDomain];
  const isSoftware = normalizedDomain === 'software';

  const [step, setStep] = useState<VettingStep>('precheck');
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [tabSwitches, setTabSwitches] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  // Stage 1 state
  const [questionIndex, setQuestionIndex] = useState(0);
  const [micMuted, setMicMuted] = useState(false);

  // Track narrow viewports for Software webcam/desktop enforcement
  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Anti-cheat tab switch listener
  useEffect(() => {
    const onVisibilityChange = () => {
      if (
        document.hidden &&
        (step === 'stage1_interview' || step === 'stage2_practical')
      ) {
        setTabSwitches((prev) => prev + 1);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [step]);

  // Countdown timer for active stages
  useEffect(() => {
    if (step !== 'stage1_interview' && step !== 'stage2_practical') return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [step]);

  const startStage1 = () => {
    setSecondsLeft(20 * 60);
    setStep('stage1_interview');
  };

  const enterStage2 = () => {
    setSecondsLeft(20 * 60);
    setStep('stage2_practical');
  };

  const handleSubmitPractical = () => {
    setStep('submitted');
  };

  const handleReturnToDashboard = () => {
    markVettingVerified(88);
    navigate('/dashboard');
  };

  const stageLabel =
    step === 'stage1_interview'
      ? `STAGE 01 // ${formatTimer(secondsLeft)}`
      : step === 'stage2_practical'
        ? `STAGE 02 // ${formatTimer(secondsLeft)}`
        : step === 'submitted'
          ? 'ASSESSMENT COMPLETE'
          : 'SYSTEM & RULES CHECK';

  const currentQuestion = meta.questions[questionIndex];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-black flex flex-col">
      {/* Persistent Top Bar */}
      <header className="sticky top-0 z-40 h-16 bg-white border-b border-[#E5E5E5] px-4 sm:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <PillarWordmark />
          <span className="text-[#E5E5E5]" aria-hidden="true">
            |
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#525252] truncate">
            {meta.name}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-medium px-3 py-1.5 rounded-md border border-[#E5E5E5] bg-[#F5F5F5] text-black tabular-nums">
            {stageLabel}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-[#525252] tabular-nums">
          <span>Tab Switches Logged: {tabSwitches}</span>
        </div>
      </header>

      {/* Main Distraction-Free Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 md:py-14">
        {step === 'precheck' && (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="space-y-3">
              {isSoftware ? (
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium px-3 py-1 rounded bg-[#F59E0B] text-black">
                  <Laptop className="w-3.5 h-3.5" />
                  <span>LAPTOP + VIDEO REQUIRED</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium px-3 py-1 rounded border border-[#E5E5E5] bg-[#F5F5F5] text-black">
                  <Mic className="w-3.5 h-3.5" />
                  <span>MOBILE-FRIENDLY • AUDIO-FIRST</span>
                </span>
              )}

              <h1 className="text-3xl md:text-4xl font-medium tracking-[-0.015em] text-black">
                40-Minute Domain Vetting
              </h1>
              <p className="text-sm md:text-base text-[#525252] leading-relaxed">
                Welcome, <span className="text-black font-medium">{user?.fullName || 'Candidate'}</span>. Complete both stages in one sitting. You get one attempt per 60 days for {meta.name}.
              </p>
            </div>

            {/* 2-Stage Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-[#E5E5E5] rounded-xl p-5 bg-white space-y-1.5">
                <div className="font-mono text-xs text-[#F59E0B]">
                  STAGE 01 • 20 MINUTES
                </div>
                <div className="text-base font-medium text-black">
                  AI Domain Interview
                </div>
                <p className="text-xs text-[#525252] leading-relaxed">
                  Character, work ethic, CV deep dive, and real-world scenario follow-ups.
                </p>
              </div>

              <div className="border border-[#E5E5E5] rounded-xl p-5 bg-white space-y-1.5">
                <div className="font-mono text-xs text-[#F59E0B]">
                  STAGE 02 • 20 MINUTES
                </div>
                <div className="text-base font-medium text-black">
                  {meta.practicalLabel}
                </div>
                <p className="text-xs text-[#525252] leading-relaxed">
                  Hands-on practical workspace evaluating execution under real constraints.
                </p>
              </div>
            </div>

            {/* Device Check */}
            <div className="border border-[#E5E5E5] rounded-xl p-6 bg-[#F5F5F5] space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
                System Check
              </div>
              {isSoftware ? (
                isMobileViewport ? (
                  <div className="flex items-start gap-3 text-sm text-black">
                    <MonitorX className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Desktop / Laptop Viewport Required</p>
                      <p className="text-xs text-[#525252] mt-1">
                        Software &amp; Engineering live coding requires a desktop screen, webcam, and microphone. Please open this link on a laptop to begin.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-black">
                    <span className="inline-flex items-center gap-1.5">
                      <Laptop className="w-4 h-4 text-[#55DB9C]" />
                      Desktop Viewport: Ready
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Video className="w-4 h-4 text-[#55DB9C]" />
                      Webcam: Ready
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Mic className="w-4 h-4 text-[#55DB9C]" />
                      Microphone: Ready
                    </span>
                  </div>
                )
              ) : (
                <div className="flex items-center gap-2 text-xs font-mono text-black">
                  <Mic className="w-4 h-4 text-[#55DB9C]" />
                  <span>Audio-First Microphone Check: Ready</span>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={isSoftware && isMobileViewport}
              onClick={startStage1}
              className="w-full rounded-lg bg-[#000000] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#F59E0B] hover:text-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Begin Stage 1 (20:00)
            </button>
          </div>
        )}

        {step === 'stage1_interview' && (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* #0A0A0A Dark Focus Card */}
            <div className="bg-[#0A0A0A] text-white rounded-2xl p-8 md:p-10 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#F59E0B]">
                  <span className="h-2 w-2 rounded-full bg-[#F59E0B] animate-pulse" />
                  <span>
                    {micMuted ? 'MIC MUTED • AI INTERVIEWER SPEAKING' : 'LISTENING...'}
                  </span>
                </div>

                <span className="font-mono text-[11px] text-white/50">
                  QUESTION {questionIndex + 1} OF {meta.questions.length}
                </span>
              </div>

              <div className="space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  {currentQuestion.type}
                </div>
                <blockquote className="text-xl md:text-2xl font-normal tracking-normal leading-snug text-white">
                  “{currentQuestion.text}”
                </blockquote>
              </div>

              <div className="flex items-center gap-1.5 h-8" aria-label="Audio waveform">
                {WAVEFORM_BARS.map((height, idx) => (
                  <span
                    key={idx}
                    className="waveform-bar w-[2px] rounded-full bg-[#F59E0B]"
                    style={{
                      height: `${height}px`,
                      animationDelay: `${idx * 0.08}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Live Scrolling Transcript Panel */}
            <div className="border border-[#E5E5E5] rounded-xl p-6 bg-white space-y-4">
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#525252]">
                  Live Transcript
                </span>
                <span className="font-mono text-[11px] text-[#525252]">
                  Auto-save active — safe against network drops
                </span>
              </div>

              <div className="space-y-3 max-h-44 overflow-y-auto text-sm">
                {meta.questions.slice(0, questionIndex + 1).map((q, idx) => (
                  <div key={q.type} className="space-y-1.5">
                    <div className="font-mono text-[11px] text-[#F59E0B]">
                      AI INTERVIEWER • Q{idx + 1}
                    </div>
                    <p className="text-black">{q.text}</p>
                    {idx < questionIndex && (
                      <p className="text-[#525252] pl-3 border-l-2 border-[#E5E5E5]">
                        [Candidate audio response recorded and transcribed]
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMicMuted((m) => !m)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-medium text-black hover:border-black transition-colors cursor-pointer"
                >
                  {micMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span>{micMuted ? 'Unmute Mic' : 'Mute Mic'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setQuestionIndex((prev) =>
                      prev + 1 < meta.questions.length ? prev + 1 : 0
                    )
                  }
                  className="rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-2.5 text-sm font-medium text-black hover:border-black transition-colors cursor-pointer"
                >
                  Next Question (Demo)
                </button>
              </div>

              <button
                type="button"
                onClick={enterStage2}
                className="rounded-lg bg-[#000000] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#F59E0B] hover:text-black transition-colors cursor-pointer"
              >
                Finish Stage 1 &amp; Enter Practical Test →
              </button>
            </div>
          </div>
        )}

        {step === 'stage2_practical' && (
          <div>
            {normalizedDomain === 'software' && (
              <SoftwareSandbox onSubmit={handleSubmitPractical} />
            )}
            {normalizedDomain === 'finance' && (
              <FinanceSandbox onSubmit={handleSubmitPractical} />
            )}
            {normalizedDomain === 'operations' && (
              <OperationsSandbox onSubmit={handleSubmitPractical} />
            )}
            {normalizedDomain === 'sales' && (
              <SalesSandbox onSubmit={handleSubmitPractical} />
            )}
          </div>
        )}

        {step === 'submitted' && (
          <div className="max-w-xl mx-auto border border-[#E5E5E5] rounded-2xl p-8 md:p-10 bg-white space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-black">
              <CheckCircle2 className="w-4 h-4 text-[#55DB9C]" />
              <span>Submission Confirmed</span>
            </div>

            <h1 className="text-3xl font-medium tracking-[-0.015em] text-black">
              40-Minute Vetting Submitted.
            </h1>

            <div className="border border-[#E5E5E5] rounded-xl p-5 bg-[#F5F5F5] font-mono text-xs space-y-2.5">
              <div className="flex justify-between">
                <span className="text-[#525252]">Stage 1:</span>
                <span className="text-black font-medium">Completed</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#525252]">Stage 2:</span>
                <span className="text-black font-medium">Submitted</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#525252]">Evaluation Status:</span>
                <span className="text-[#F59E0B] font-medium">Processing</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReturnToDashboard}
              className="w-full rounded-lg bg-[#000000] px-5 py-3 text-sm font-medium text-white hover:bg-[#F59E0B] hover:text-black transition-colors cursor-pointer"
            >
              Return to Dashboard
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
