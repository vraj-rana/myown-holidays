import { useState, useEffect } from "react";
import { X, Send, CheckCircle2, ShieldCheck } from "lucide-react";

export function ConsultationWizard() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "United Kingdom",
    timeline: "3months",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setSubmitted(false);
    };

    window.addEventListener("open-consultation", handleOpen);
    return () => window.removeEventListener("open-consultation", handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForm((f) => ({
      ...f,
      name: f.name.trim(),
      email: f.email.trim(),
      phone: f.phone.trim(),
      message: f.message.trim(),
    }));
    setLoading(true);

    // Simulate advisory routing
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity duration-500 ease-out"
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="consultation-heading"
        className="theme-dark fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-border bg-background shadow-lift transition-transform duration-500 ease-out animate-in slide-in-from-right"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/50 px-6 py-6 md:px-8">
          <div>
            <span className="eyebrow">Priority Desk</span>
            <h3 id="consultation-heading" className="display-md text-2xl mt-1">
              Request Consultation
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded-full border border-border p-2 hover:bg-muted transition-colors duration-300 cursor-pointer"
            aria-label="Close consultation panel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8 md:px-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-2">
                <label
                  htmlFor="consult-name"
                  className="text-[0.68rem] font-bold uppercase tracking-wider text-foreground/60"
                >
                  Full Name
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  maxLength={80}
                  placeholder="e.g. Alexander Mercer"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="grid gap-2">
                  <label
                    htmlFor="consult-email"
                    className="text-[0.68rem] font-bold uppercase tracking-wider text-foreground/60"
                  >
                    Email Address
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    required
                    maxLength={120}
                    placeholder="name@domain.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
                  />
                </div>

                <div className="grid gap-2">
                  <label
                    htmlFor="consult-phone"
                    className="text-[0.68rem] font-bold uppercase tracking-wider text-foreground/60"
                  >
                    Contact Number
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    required
                    maxLength={25}
                    pattern="[0-9+() -]{7,25}"
                    placeholder="+44 (0) 7700 900077"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="grid gap-2">
                  <label
                    htmlFor="consult-dest"
                    className="text-[0.68rem] font-bold uppercase tracking-wider text-foreground/60"
                  >
                    Target Destination
                  </label>
                  <select
                    id="consult-dest"
                    value={form.destination}
                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background/50 px-4 py-3.5 text-sm outline-none transition-all focus:border-primary/50 cursor-pointer"
                  >
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="United States">United States</option>
                    <option value="Germany">Germany</option>
                    <option value="Japan">Japan</option>
                    <option value="Singapore">Singapore</option>
                    <option value="Dubai">Dubai</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>

                <div className="grid gap-2">
                  <label
                    htmlFor="consult-timeline"
                    className="text-[0.68rem] font-bold uppercase tracking-wider text-foreground/60"
                  >
                    Relocation Timeline
                  </label>
                  <select
                    id="consult-timeline"
                    value={form.timeline}
                    onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background/50 px-4 py-3.5 text-sm outline-none transition-all focus:border-primary/50 cursor-pointer"
                  >
                    <option value="immediate">Within 30 Days</option>
                    <option value="3months">1–3 Months</option>
                    <option value="6months">3–6 Months</option>
                    <option value="planning">Just Planning</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-2">
                <label
                  htmlFor="consult-message"
                  className="text-[0.68rem] font-bold uppercase tracking-wider text-foreground/60"
                >
                  Case Details / Message
                </label>
                <textarea
                  id="consult-message"
                  rows={4}
                  maxLength={1000}
                  placeholder="Share details about your education, current profession, or any visa specific inquiries..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/10 resize-none"
                />
              </div>

              <div className="flex items-start gap-2.5 text-xs text-muted-foreground bg-muted/40 p-4 rounded-2xl border border-border/40">
                <ShieldCheck className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Your details are secured under ISO standards. Information is solely shared with
                  licensed consultants allocated to your case.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full justify-center items-center gap-2 rounded-xl bg-primary py-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Routing details..." : "Submit request"}
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          ) : (
            <div className="text-center space-y-6 py-12">
              <CheckCircle2 className="mx-auto h-16 w-16 text-primary animate-pulse" />
              <div>
                <h4 className="display-md text-2xl">Case Assigned Successfully</h4>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong>{form.name}</strong>. A dedicated visa consultant is reviewing
                  your profile and will contact you via email (<strong>{form.email}</strong>) or
                  phone within four hours.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="mt-6 rounded-xl border border-border px-8 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] hover:bg-muted transition-all duration-300"
              >
                Return to homepage
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
