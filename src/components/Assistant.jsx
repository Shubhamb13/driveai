import { useState } from "react";

const examplePrompts = [
  "Show me SUVs under 20 lakhs",
  "Compare your top two models",
  "Show me prices in dollars",
  "Which car is best for a family of five?",
  "I'd like to book a test drive for your flagship model this Saturday in Kochi",

  "Show all cars again",
];

const Assistant = ({ onAsk, reply }) => {
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;

      setQuery(transcript);
      onAsk(transcript);
    };
    recognition.start();
  };
  const [query, setQuery] = useState("");
  return (
    <aside className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm rounded-lg border border-slate-200 bg-white p-4 shadow-2xl">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-700">
            DriveAI Assistant
          </p>
          <h2 className="mt-1 text-xl font-black text-slate-950">
            Ask the showroom
          </h2>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {examplePrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onAsk(prompt)}
            className="rounded-full border border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-600 transition hover:border-cyan-600 hover:text-cyan-700"
          >
            {prompt}
          </button>
        ))}
      </div>
      <div className="rounded-lg bg-slate-100 p-3 text-sm text-slate-700 mt-2">
        {reply}
      </div>

      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          onAsk(query);
          setQuery("");
        }}
      >
        <input
          value={query}
          type="text"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask DriveAI..."
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-cyan-600"
        />
        <button
          type="button"
          onClick={startListening}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 transition hover:border-cyan-600 hover:text-cyan-700"
        >
          Mic
        </button>
        <button
          type="submit"
          className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-cyan-700"
        >
          Send
        </button>
      </form>
    </aside>
  );
};

export default Assistant;
