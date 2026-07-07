import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BotMessageSquare,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock3,
  FileText,
  ListChecks,
  NotebookPen,
  PlayCircle,
  SendHorizonal,
  User,
} from 'lucide-react';
import AvatarStage from '../components/AvatarStage';
import ProgressBar from '../components/ProgressBar';
import {
  courses,
  lessons,
  sampleChat,
  sampleQuiz,
  sampleTranscript,
  type ChatMessage,
} from '../data/mockData';

export default function LessonPlayer() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === Number(courseId)) ?? courses[0];
  // Lesson content is mocked for AI Foundations; other courses reuse it as a preview.
  const courseLessons = lessons;
  const activeLesson =
    courseLessons.find((l) => l.id === Number(lessonId)) ??
    courseLessons.find((l) => !l.completed) ??
    courseLessons[0];
  const activeIndex = courseLessons.findIndex((l) => l.id === activeLesson.id);
  const nextLesson = courseLessons[activeIndex + 1];
  const completedCount = courseLessons.filter((l) => l.completed).length;
  const progressPct = Math.round((completedCount / courseLessons.length) * 100);

  const modules = useMemo(() => {
    const grouped = new Map<number, typeof courseLessons>();
    for (const l of courseLessons) {
      grouped.set(l.module, [...(grouped.get(l.module) ?? []), l]);
    }
    return [...grouped.entries()];
  }, [courseLessons]);

  const [transcriptOpen, setTranscriptOpen] = useState(true);
  const [notes, setNotes] = useState(
    'AI = systems that perform tasks needing human intelligence.\nMachine learning: learns patterns from data, not fixed rules.\nKey point for Libya: AI literacy is a national opportunity.',
  );
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [chat, setChat] = useState<ChatMessage[]>(sampleChat);
  const [draft, setDraft] = useState('');

  const score = sampleQuiz.filter((q) => answers[q.id] === q.correctIndex).length;

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;
    const userMsg: ChatMessage = { id: chat.length + 1, role: 'user', text };
    const aiMsg: ChatMessage = {
      id: chat.length + 2,
      role: 'ai',
      text: 'Great question! In the full platform I answer live. For this preview: keep exploring the lesson, try the quiz below, and remember — the best way to learn AI is to use it thoughtfully every day.',
    };
    setChat([...chat, userMsg, aiMsg]);
    setDraft('');
  };

  return (
    <div className="bg-navy-50/50">
      {/* breadcrumbs + course header */}
      <div className="border-b border-navy-100 bg-white">
        <div className="container-page py-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-navy-500">
            <Link to="/" className="hover:text-emerald-700">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link to="/courses" className="hover:text-emerald-700">Course Catalog</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link to={`/learn/${course.id}`} className="hover:text-emerald-700">{course.title}</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium text-navy-800">{activeLesson.title}</span>
          </nav>
        </div>
      </div>

      <div className="container-page grid gap-8 py-8 lg:grid-cols-[280px_1fr] xl:grid-cols-[280px_1fr_340px] lg:py-10">
        {/* ── Left: module navigation ─────────────────────────────────── */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600">Course</p>
            <h2 className="mt-1 font-display text-base font-bold text-navy-900">{course.title}</h2>
            <div className="mt-3 flex items-center justify-between text-xs text-navy-500">
              <span>
                {completedCount}/{courseLessons.length} lessons
              </span>
              <span className="font-semibold text-navy-800">{progressPct}%</span>
            </div>
            <ProgressBar value={progressPct} className="mt-1.5" label="Course progress" />

            <nav className="mt-5 space-y-5" aria-label="Course lessons">
              {modules.map(([moduleNo, items]) => (
                <div key={moduleNo}>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-400">
                    Module {moduleNo}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {items.map((l) => {
                      const isActive = l.id === activeLesson.id;
                      return (
                        <li key={l.id}>
                          <button
                            type="button"
                            onClick={() => navigate(`/learn/${course.id}/${l.id}`)}
                            className={`flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left text-[13px] transition-colors ${
                              isActive
                                ? 'bg-emerald-50 font-semibold text-emerald-800 ring-1 ring-emerald-200'
                                : 'text-navy-600 hover:bg-navy-50'
                            }`}
                            aria-current={isActive ? 'true' : undefined}
                          >
                            {l.completed ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                            ) : isActive ? (
                              <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                            ) : (
                              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden="true" />
                            )}
                            <span className="flex-1 leading-snug">{l.title}</span>
                            <span className="text-[11px] text-navy-400">{l.duration}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* ── Center: lesson content ──────────────────────────────────── */}
        <div className="min-w-0">
          <AvatarStage lessonTitle={activeLesson.title} />

          <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                {activeLesson.title}
              </h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-navy-500">
                <span className="inline-flex items-center gap-1.5">
                  <BotMessageSquare className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Instructor: Libya AI Academy AI Tutor
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-4 w-4 text-emerald-600" aria-hidden="true" /> {activeLesson.duration}
                </span>
                <span>Module {activeLesson.module} of 3</span>
              </p>
            </div>
            {nextLesson && (
              <button
                type="button"
                onClick={() => navigate(`/learn/${course.id}/${nextLesson.id}`)}
                className="btn-primary"
              >
                Next Lesson <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* transcript */}
          <section className="card mt-6 overflow-hidden">
            <button
              type="button"
              onClick={() => setTranscriptOpen(!transcriptOpen)}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
              aria-expanded={transcriptOpen}
            >
              <span className="inline-flex items-center gap-2.5 font-display text-base font-semibold text-navy-900">
                <FileText className="h-5 w-5 text-emerald-600" aria-hidden="true" /> Lesson Transcript
              </span>
              <ChevronDown
                className={`h-5 w-5 text-navy-400 transition-transform ${transcriptOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {transcriptOpen && (
              <div className="space-y-4 border-t border-navy-100 px-6 py-5">
                {sampleTranscript.map((line) => (
                  <div key={line.time} className="flex gap-4">
                    <span className="mt-0.5 shrink-0 rounded-md bg-navy-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                      {line.time}
                    </span>
                    <p className="text-sm leading-relaxed text-navy-700">{line.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* notes */}
          <section className="card mt-6 p-6">
            <h2 className="inline-flex items-center gap-2.5 font-display text-base font-semibold text-navy-900">
              <NotebookPen className="h-5 w-5 text-emerald-600" aria-hidden="true" /> My Lesson Notes
            </h2>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="mt-4 w-full resize-y rounded-xl border border-navy-200 bg-navy-50/50 p-4 text-sm leading-relaxed text-navy-800 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              aria-label="Lesson notes"
            />
            <p className="mt-2 text-xs text-navy-400">Notes are saved to your device in this preview.</p>
          </section>

          {/* quiz */}
          <section className="card mt-6 p-6">
            <div className="flex items-center justify-between">
              <h2 className="inline-flex items-center gap-2.5 font-display text-base font-semibold text-navy-900">
                <ListChecks className="h-5 w-5 text-emerald-600" aria-hidden="true" /> Knowledge Check
              </h2>
              {quizSubmitted && (
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    score === sampleQuiz.length
                      ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                      : 'bg-gold-50 text-gold-700 ring-1 ring-gold-200'
                  }`}
                >
                  Score: {score}/{sampleQuiz.length}
                </span>
              )}
            </div>

            <div className="mt-5 space-y-6">
              {sampleQuiz.map((q, qi) => (
                <fieldset key={q.id}>
                  <legend className="text-sm font-semibold text-navy-900">
                    {qi + 1}. {q.question}
                  </legend>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, oi) => {
                      const selected = answers[q.id] === oi;
                      const showState = quizSubmitted && selected;
                      const correct = oi === q.correctIndex;
                      return (
                        <label
                          key={opt}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3.5 text-sm transition-all ${
                            showState
                              ? correct
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                                : 'border-red-300 bg-red-50 text-red-900'
                              : selected
                                ? 'border-emerald-400 bg-emerald-50/60 text-navy-900'
                                : 'border-navy-200 bg-white text-navy-700 hover:border-emerald-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`quiz-${q.id}`}
                            checked={selected}
                            onChange={() => {
                              setAnswers({ ...answers, [q.id]: oi });
                              setQuizSubmitted(false);
                            }}
                            className="mt-0.5 accent-emerald-600"
                          />
                          <span className="leading-snug">{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setQuizSubmitted(true)}
                disabled={Object.keys(answers).length < sampleQuiz.length}
                className="btn-dark disabled:cursor-not-allowed disabled:opacity-40"
              >
                Check Answers
              </button>
              {quizSubmitted && score === sampleQuiz.length && (
                <p className="text-sm font-semibold text-emerald-700">
                  Excellent — you&rsquo;re ready for the next lesson! 🎉
                </p>
              )}
            </div>
          </section>

          {nextLesson && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => navigate(`/learn/${course.id}/${nextLesson.id}`)}
                className="btn-primary !px-7"
              >
                Continue to “{nextLesson.title}” <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* ── Right: Ask the AI Teacher ───────────────────────────────── */}
        <aside className="xl:sticky xl:top-24 xl:self-start">
          <div className="card flex flex-col overflow-hidden xl:h-[calc(100vh-8rem)] xl:max-h-[720px]">
            <div className="flex items-center gap-3 border-b border-navy-100 bg-navy-950 px-5 py-4 text-white">
              <div className="relative">
                <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-pulse-ring" />
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700">
                  <BotMessageSquare className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div>
                <p className="font-display text-sm font-semibold">Ask the AI Teacher</p>
                <p className="text-[11px] text-emerald-300">Answers about this lesson, instantly</p>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto bg-navy-50/50 p-5" aria-live="polite">
              {chat.map((m) => (
                <div key={m.id} className={`flex gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      m.role === 'user' ? 'bg-navy-900 text-white' : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {m.role === 'user' ? (
                      <User className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <BotMessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed shadow-soft ${
                      m.role === 'user'
                        ? 'rounded-tr-sm bg-navy-900 text-white'
                        : 'rounded-tl-sm border border-navy-100 bg-white text-navy-700'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form
              className="flex items-center gap-2 border-t border-navy-100 bg-white p-4"
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask anything about this lesson…"
                className="min-w-0 flex-1 rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-2.5 text-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                aria-label="Message the AI teacher"
              />
              <button type="submit" className="btn-primary !rounded-xl !px-3.5 !py-2.5" aria-label="Send message">
                <SendHorizonal className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
}
