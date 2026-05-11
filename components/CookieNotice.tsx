"use client";

import { useEffect, useState } from "react";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem("atlasplan-cookie-consent") !== "accepted");
  }, []);

  if (!visible) return null;

  return (
    <section id="cookies" aria-label="Cookie notice" className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white/92 p-5 shadow-2xl shadow-slate-950/15 backdrop-blur-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm leading-6 text-slate-600">
          We use essential cookies to run the site and optional analytics cookies to understand aggregate product interest. You can accept or continue with essential cookies only.
        </p>
        <div className="flex shrink-0 gap-3">
          <button className="focus-ring rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700" onClick={() => setVisible(false)}>Essential only</button>
          <button className="focus-ring rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white" onClick={() => { localStorage.setItem("atlasplan-cookie-consent", "accepted"); setVisible(false); }}>Accept</button>
        </div>
      </div>
    </section>
  );
}
