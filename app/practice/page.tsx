"use client";

import { useState } from "react";
import conversationsData from "../../data/conversations.json";

type Conversation = {
  id: number;
  title: string;
  content: string[];
};

const conversations = conversationsData as Conversation[];

export default function PracticePage() {
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [response, setResponse] = useState("");
  const [feedback, setFeedback] = useState("");

  const hasNextLine =
    conversation != null && currentLineIndex < conversation.content.length - 1;

  const handleGenerateConversation = () => {
    if (conversations.length === 0) return;
    const next =
      conversations[Math.floor(Math.random() * conversations.length)] ?? null;
    setConversation(next);
    setCurrentLineIndex(0);
    setResponse("");
    setFeedback("");
  };

  const handleSubmitResponse = () => {
    if (!conversation) return;
    const trimmed = response.trim();

    if (trimmed.length > 20) {
      setFeedback("Good job! Clear response.");
    } else {
      setFeedback("Try to provide more details.");
    }
  };

  const handleNextLine = () => {
    if (!conversation || !hasNextLine) return;
    setCurrentLineIndex((prev) => prev + 1);
    setResponse("");
    setFeedback("");
  };

  return (
    <main className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Practice Session
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg sm:leading-8">
          Generate a realistic workplace conversation and practice responding
          clearly and professionally.
        </p>

        <div className="mt-8 w-full rounded-2xl border border-zinc-200 bg-white p-6 text-left shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
            {conversation ? conversation.title : "Conversation"}
            {conversation && (
              <span className="ml-2 text-xs font-normal text-zinc-500 dark:text-zinc-400">
                Line {currentLineIndex + 1} of {conversation.content.length}
              </span>
            )}
          </div>
          <div className="mt-3 rounded-xl bg-zinc-50 p-4 text-sm leading-6 text-zinc-600 dark:bg-black/40 dark:text-zinc-300">
            {conversation ? (
              <p>{conversation.content[currentLineIndex]}</p>
            ) : (
              "Your generated conversation will appear here."
            )}
          </div>
        </div>

        {conversation && (
          <div className="mt-6 w-full text-left">
            <label
              htmlFor="response"
              className="text-sm font-medium text-zinc-900 dark:text-zinc-50"
            >
              Your response
            </label>
            <textarea
              id="response"
              rows={3}
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
              placeholder="Type how you would respond in this situation..."
            />
            {feedback && (
              <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                {feedback}
              </p>
            )}
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={handleSubmitResponse}
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Submit Response
              </button>
              <button
                type="button"
                onClick={handleNextLine}
                disabled={!feedback || !hasNextLine}
                className="inline-flex items-center justify-center rounded-xl border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 transition disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-100"
              >
                {hasNextLine ? "Next Line" : "No More Lines"}
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleGenerateConversation}
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Generate Conversation
        </button>
      </div>
    </main>
  );
}
