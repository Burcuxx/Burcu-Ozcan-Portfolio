"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AssistantIcon } from "@/components/AssistantIcon";
import { FAQ_INITIAL, faq } from "@/data/chat";
import { profile } from "@/data/profile";

type Message = { role: "user" | "assistant"; content: string };

const MAX_CHARS = 1000;
const LOW_REMAINING = 3; // show the "questions left" note from this point down
const QUESTION_GAP = 16; // space above the newest question, in pixels

/**
 * Turns URLs, bare domains (such as ipekyol.com.tr) and email addresses in plain text into
 * links. Trailing punctuation is left out of the link.
 */
function linkify(text: string): ReactNode[] {
  const pattern =
    /(https?:\/\/[^\s]*[^\s.,;:!?)]|[\w.+-]+@[\w-]+\.[\w.-]*\w|(?<![\w@/.-])(?:[a-z0-9-]+\.)+(?:com\.tr|com|de)\b)/gi;
  return text.split(pattern).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.startsWith("http")
      ? part
      : part.includes("@")
        ? `mailto:${part}`
        : `https://${part}`;
    return (
      <a
        key={i}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className="break-words text-accent underline underline-offset-2"
      >
        {/* Show web links without the protocol, "www." and trailing slash so they stay short. */}
        {href.startsWith("http")
          ? part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
          : part}
      </a>
    );
  });
}

/**
 * Chat panel. Suggested questions always work (pre-written answers, no network).
 * Typing free-form questions is enabled only when `apiUrl` points at the chat Worker.
 */
export function ChatWidget({ apiUrl }: { apiUrl: string }) {
  const canType = Boolean(apiUrl);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null); // free-form questions left today
  const [limitReached, setLimitReached] = useState(false);
  const [showAll, setShowAll] = useState(false); // all suggested questions, not just the first few
  const [teaser, setTeaser] = useState(false); // small greeting bubble above the launcher
  const listRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLDivElement>(null); // the newest question
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => m.content));
  const suggestions = faq.filter((item) => !asked.has(item.question));
  const lastQuestion = messages.findLastIndex((m) => m.role === "user");

  // Bring the newest question to the top, so its answer is always readable from the start.
  // Scrolling to the bottom would hide the start of long answers behind the suggestions.
  useEffect(() => {
    const list = listRef.current;
    const question = questionRef.current;
    if (!list || !question) return;
    list.scrollTo({ top: question.offsetTop - list.offsetTop - QUESTION_GAP });
  }, [messages]);

  useEffect(() => {
    if (!open) {
      // Closing the chat stops a running answer, so no tokens are spent on text nobody reads.
      abortRef.current?.abort();
      return;
    }
    // Focus the input on wide screens only: on phones the panel is full screen and an
    // immediately opening keyboard would hide the suggested questions.
    if (window.matchMedia("(min-width: 640px)").matches) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // On phones the chat is full screen: lock the page behind it so it doesn't scroll, and
  // restore the exact scroll position on close (position: fixed also works in iOS Safari).
  useEffect(() => {
    if (!open || !window.matchMedia("(max-width: 639px)").matches) return;
    const y = window.scrollY;
    const body = document.body.style;
    const prev = {
      position: body.position,
      top: body.top,
      width: body.width,
      overflow: body.overflow,
    };
    Object.assign(body, { position: "fixed", top: `-${y}px`, width: "100%", overflow: "hidden" });
    return () => {
      Object.assign(body, prev);
      window.scrollTo({ top: y, behavior: "instant" });
    };
  }, [open]);

  // Greet first-time visitors with a small bubble after a few seconds (once per visit).
  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem("chat-teaser-dismissed") === "1";
    } catch {
      // Storage unavailable: show the bubble anyway.
    }
    if (dismissed) return;
    const timer = window.setTimeout(() => setTeaser(true), 4000);
    return () => window.clearTimeout(timer);
  }, []);

  function hideTeaser() {
    setTeaser(false);
    try {
      sessionStorage.setItem("chat-teaser-dismissed", "1");
    } catch {
      // Storage unavailable: the bubble just stays hidden for this page view.
    }
  }

  function openChat() {
    setOpen(true);
    hideTeaser();
  }

  // Stop a running answer if the component unmounts.
  useEffect(() => () => abortRef.current?.abort(), []);

  /** Clears the conversation (the daily allowance of typed questions is kept by the Worker). */
  function startOver() {
    if (busy) return;
    setMessages([]);
    setShowAll(false);
    inputRef.current?.focus();
  }

  /** Suggested questions are answered instantly from pre-written text: no AI call, no quota. */
  function askSuggested(item: (typeof faq)[number]) {
    if (busy) return;
    setShowAll(false);
    setMessages((prev) => [
      ...prev,
      { role: "user", content: item.question },
      { role: "assistant", content: item.answer },
    ]);
  }

  /** Free-form questions go to the chat Worker, which streams the AI's answer back. */
  async function send(text: string) {
    const question = text.trim().slice(0, MAX_CHARS);
    if (!canType || !question || busy || limitReached) return;

    const history: Message[] = [...messages, { role: "user", content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;
    const appendToAnswer = (chunk: string) =>
      setMessages((prev) => {
        const next = prev.slice();
        const last = next[next.length - 1];
        next[next.length - 1] = { ...last, content: last.content + chunk };
        return next;
      });

    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });
      const left = res.headers.get("X-Chat-Remaining");
      if (left !== null) setRemaining(Number(left));

      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
          limitReached?: boolean;
        } | null;
        if (data?.limitReached) setLimitReached(true);
        appendToAnswer(data?.error ?? "Sorry, something went wrong. Please try again.");
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        appendToAnswer(decoder.decode(value, { stream: true }));
      }
      // Flush any bytes of a multi-byte character (e.g. "ş") left over from the last chunk.
      const rest = decoder.decode();
      if (rest) appendToAnswer(rest);
      if (left === "0") setLimitReached(true);
    } catch (error) {
      if ((error as Error).name === "AbortError") {
        // Stopped by the visitor: keep a partial answer, drop an empty bubble.
        setMessages((prev) => (prev[prev.length - 1]?.content === "" ? prev.slice(0, -1) : prev));
      } else {
        appendToAnswer("Sorry, I couldn't connect. Please check your connection and try again.");
      }
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  const suggestionButtons = (compact: boolean) => {
    const limit = compact ? 4 : FAQ_INITIAL;
    const visible = showAll ? suggestions : suggestions.slice(0, limit);
    const hidden = suggestions.length - visible.length;
    const base = "rounded-xl border text-left transition disabled:opacity-50";
    const size = compact ? "px-2.5 py-1 text-xs" : "w-full px-3 py-2 text-sm";
    return (
      <ul className={compact ? "flex flex-wrap gap-2" : "mt-3 flex flex-col gap-2"}>
        {visible.map((item) => (
          <li key={item.question}>
            <button
              type="button"
              onClick={() => askSuggested(item)}
              disabled={busy}
              className={`${base} ${size} border-line hover:border-terracotta hover:text-accent`}
            >
              {item.question}
            </button>
          </li>
        ))}
        {hidden > 0 && (
          <li>
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className={`${base} ${size} border-dashed border-terracotta/60 text-accent hover:bg-peach`}
            >
              More questions ({hidden})
            </button>
          </li>
        )}
      </ul>
    );
  };

  return (
    <>
      {teaser && !open && (
        <div className="fixed right-4 bottom-[5.25rem] z-40 w-[min(17rem,calc(100vw-2rem))] animate-[chat-teaser_0.45s_cubic-bezier(0.2,0.9,0.3,1.2)] motion-reduce:animate-none sm:right-6 sm:bottom-24">
          <button
            type="button"
            onClick={openChat}
            className="w-full rounded-2xl rounded-br-sm border border-line bg-surface p-3 pr-9 text-left text-sm shadow-xl shadow-terracotta/15 transition hover:border-terracotta"
          >
            <span className="block font-medium text-rust">Hi there!</span>
            <span className="text-muted">
              Curious about Burcu&apos;s work? Ask me anything, I answer instantly.
            </span>
          </button>
          <button
            type="button"
            onClick={hideTeaser}
            aria-label="Dismiss"
            className="absolute top-1.5 right-1.5 grid size-7 place-items-center rounded-full text-muted transition hover:bg-peach hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat" : "Ask about Burcu"}
        // Hidden on phones while open: the full-screen panel has its own close button.
        className={`fixed right-4 bottom-4 z-40 isolate flex items-center gap-2 chat-cta rounded-full px-5 py-3.5 text-base font-semibold text-on-terracotta transition hover:-translate-y-0.5 hover:brightness-110 motion-reduce:transition-none sm:right-6 sm:bottom-6 ${
          open ? "max-sm:hidden" : ""
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <span className="chat-cta-sheen absolute inset-0" />
        </span>
        {open ? (
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <AssistantIcon className="size-6" />
        )}
        <span>{open ? "Close" : "Ask about Burcu"}</span>
      </button>

      <section
        id="chat-panel"
        role="dialog"
        aria-label="Chat with Burcu's portfolio assistant"
        // Stays mounted so it can animate; `inert` keeps the closed panel out of the tab order
        // and away from screen readers.
        inert={!open}
        className={`fixed inset-0 z-50 flex h-dvh origin-bottom-right flex-col overflow-hidden bg-surface transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none sm:inset-auto sm:right-6 sm:bottom-24 sm:h-auto sm:max-h-[min(75vh,620px)] sm:w-[440px] sm:rounded-2xl sm:border sm:border-line sm:shadow-2xl sm:shadow-terracotta/15 ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible translate-y-3 scale-95 opacity-0"
        }`}
      >
        <header className="relative bg-peach px-4 py-3 pr-28 sm:pr-24">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            title="Close"
            className="absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full text-accent transition hover:bg-terracotta/10 sm:top-3 sm:right-3 sm:size-8"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={startOver}
              disabled={busy}
              aria-label="Start over"
              title="Start over"
              className="absolute top-1.5 right-12 grid size-11 place-items-center rounded-full text-accent transition hover:bg-terracotta/10 disabled:opacity-40 sm:top-3 sm:size-8"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          )}
          <p className="font-serif text-xl text-rust">Ask about Burcu</p>
          {!canType && <p className="text-xs text-muted">Pick a question for an instant answer.</p>}
        </header>

        <div
          ref={listRef}
          className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
          aria-live="polite"
          // While an answer streams in, screen readers wait and announce it once complete
          // instead of reading every fragment.
          aria-busy={busy}
        >
          {messages.length === 0 ? (
            <div>
              <p className="text-sm text-muted">
                {canType
                  ? "Hi! Pick a question below or type your own about Burcu's experience, skills or projects."
                  : "Hi! Pick a question about Burcu's experience, skills or projects."}
              </p>
              {suggestionButtons(false)}
            </div>
          ) : (
            <>
              {messages.map((m, i) => (
                <div
                  key={i}
                  ref={i === lastQuestion ? questionRef : undefined}
                  className={m.role === "user" ? "flex justify-end" : "flex items-end gap-2"}
                >
                  {m.role === "assistant" && (
                    <span
                      aria-hidden="true"
                      className="grid size-7 shrink-0 place-items-center rounded-full bg-bubble text-accent"
                    >
                      <svg viewBox="0 0 24 24" className="size-3" fill="currentColor">
                        <path d="M12 3l9 9-9 9-9-9z" />
                      </svg>
                    </span>
                  )}
                  <p
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "rounded-br-sm bg-terracotta text-on-terracotta"
                        : "rounded-bl-sm bg-bubble text-foreground"
                    }`}
                  >
                    {m.role === "assistant" && m.content
                      ? linkify(m.content)
                      : m.content ||
                        (busy && i === messages.length - 1 ? (
                          <span className="inline-flex gap-1" aria-label="Thinking">
                            <span className="size-1.5 animate-bounce rounded-full bg-terracotta [animation-delay:-0.3s]" />
                            <span className="size-1.5 animate-bounce rounded-full bg-terracotta [animation-delay:-0.15s]" />
                            <span className="size-1.5 animate-bounce rounded-full bg-terracotta" />
                          </span>
                        ) : null)}
                  </p>
                </div>
              ))}
              {suggestions.length > 0 && !busy && (
                <div className="pt-1">{suggestionButtons(true)}</div>
              )}
              {suggestions.length === 0 && !canType && (
                <p className="pt-1 text-xs text-muted">
                  Have another question? Email Burcu at {linkify(profile.email)} or reach her on
                  LinkedIn: {linkify(profile.linkedin)}
                </p>
              )}
            </>
          )}
        </div>

        {canType && (
          <>
            {(limitReached || (remaining !== null && remaining <= LOW_REMAINING)) && (
              <p
                className="border-t border-line bg-peach/60 px-4 py-2 text-xs text-muted"
                role="status"
              >
                {limitReached
                  ? "You've used today's typed questions. Burcu would love to hear from you by email or LinkedIn, and the suggested questions still work."
                  : `${remaining} typed ${remaining === 1 ? "question" : "questions"} left today.`}
              </p>
            )}

            <form
              onSubmit={onSubmit}
              className="flex items-end gap-2 border-t border-line px-3 pt-3 pb-2"
            >
              <label htmlFor="chat-input" className="sr-only">
                Your question
              </label>
              <textarea
                id="chat-input"
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MAX_CHARS}
                disabled={limitReached}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send(input);
                  }
                }}
                placeholder={limitReached ? "Daily limit reached" : "Type your question…"}
                className="max-h-28 min-h-10 flex-1 resize-none rounded-xl border border-line bg-background px-3 py-2 text-base outline-none focus:border-terracotta disabled:opacity-60 sm:text-sm"
              />
              <button
                type="submit"
                disabled={busy || limitReached || !input.trim()}
                aria-label="Send"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-terracotta text-on-terracotta transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted disabled:hover:brightness-100"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
            <p className="px-4 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-center text-[11px] text-muted">
              Typed answers are AI-generated from Burcu&apos;s CV.
            </p>
          </>
        )}
      </section>
    </>
  );
}
