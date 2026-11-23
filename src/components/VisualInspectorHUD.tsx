import { useState, useEffect, useRef } from "react";
import {
  MousePointer,
  Move,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  EyeOff,
  Copy,
  Check,
  RotateCcw,
  X,
  ChevronDown,
  ChevronUp,
  Sliders,
  Sparkles,
} from "lucide-react";

interface ElementChange {
  idOrTag: string;
  originalText?: string;
  newText?: string;
  styles: Record<string, string>;
}

export function VisualInspectorHUD() {
  const [isActive, setIsActive] = useState(false);
  const [selectedEl, setSelectedEl] = useState<HTMLElement | null>(null);
  const [hoveredEl, setHoveredEl] = useState<HTMLElement | null>(null);

  // Inspector form states
  const [text, setText] = useState("");
  const [fontSize, setFontSize] = useState(16);
  const [fontWeight, setFontWeight] = useState("500");
  const [textAlign, setTextAlign] = useState("left");
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [lineHeight, setLineHeight] = useState(1);
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);
  const [opacity, setOpacity] = useState(100);
  const [color, setColor] = useState("#ffffff");

  const [copied, setCopied] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [history, setHistory] = useState<Map<HTMLElement, ElementChange>>(new Map());

  const originalStylesRef = useRef<Map<HTMLElement, string>>(new Map());
  const originalTextRef = useRef<Map<HTMLElement, string>>(new Map());

  // Listen to hover & clicks when inspector mode is active
  useEffect(() => {
    if (!isActive) {
      setHoveredEl(null);
      return;
    }

    const handlePointerMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target || target.closest("#visual-inspector-ui")) {
        setHoveredEl(null);
        return;
      }
      setHoveredEl(target);
    };

    const handleClick = (e: MouseEvent) => {
      let target = e.target as HTMLElement;
      if (!target || target.closest("#visual-inspector-ui")) return;

      e.preventDefault();
      e.stopPropagation();

      // If user clicked on a wrapper DIV that immediately wraps a heading or text element, target the heading
      if (
        (target.tagName === "DIV" || target.tagName === "SECTION") &&
        target.children.length === 1 &&
        target.children[0] &&
        ["H1", "H2", "H3", "H4", "P", "A", "BUTTON"].includes(target.children[0].tagName)
      ) {
        target = target.children[0] as HTMLElement;
      }

      setSelectedEl(target);

      // Save initial snapshot if not already saved
      if (!originalStylesRef.current.has(target)) {
        originalStylesRef.current.set(target, target.getAttribute("style") || "");
        originalTextRef.current.set(target, target.innerText || "");
      }

      // Read current computed styles
      const computed = window.getComputedStyle(target);
      const parsedSize = parseFloat(computed.fontSize) || 16;
      const parsedWeight = computed.fontWeight || "500";
      const parsedAlign = computed.textAlign || "left";
      const parsedSpacing = parseFloat(computed.letterSpacing) || 0;
      const parsedLineH = parseFloat(computed.lineHeight) / parsedSize || 1;
      const parsedOpacity = Math.round((parseFloat(computed.opacity) || 1) * 100);

      // Parse existing pixel transforms if any (ignoring % transforms like translateY(-100%))
      const transform = target.style.transform || "";
      const matchX = transform.match(/translateX\(([-0-9.]+)px\)/);
      const matchY = transform.match(/translateY\(([-0-9.]+)px\)/);

      setText(target.innerText || "");
      setFontSize(Math.round(parsedSize));
      setFontWeight(parsedWeight);
      setTextAlign(parsedAlign);
      setLetterSpacing(Math.round(parsedSpacing * 10) / 10);
      setLineHeight(Math.round(parsedLineH * 100) / 100 || 1);
      setOpacity(parsedOpacity);
      setPosX(matchX && matchX[1] ? parseFloat(matchX[1]) : 0);
      setPosY(matchY && matchY[1] ? parseFloat(matchY[1]) : 0);
    };

    window.addEventListener("mousemove", handlePointerMove, true);
    window.addEventListener("click", handleClick, true);

    return () => {
      window.removeEventListener("mousemove", handlePointerMove, true);
      window.removeEventListener("click", handleClick, true);
    };
  }, [isActive]);

  // Apply changes to selected element
  const applyStyle = (prop: string, val: string) => {
    if (!selectedEl) return;
    selectedEl.style.setProperty(prop, val, "important");

    // Track changes for copying
    setHistory((prev) => {
      const next = new Map(prev);
      const existing = next.get(selectedEl) || {
        idOrTag: getIdentifier(selectedEl),
        styles: {},
      };
      existing.styles[prop] = val;
      next.set(selectedEl, existing);
      return next;
    });
  };

  const applyText = (newVal: string) => {
    if (!selectedEl) return;
    setText(newVal);

    // If only one text node, replace it cleanly; otherwise update innerText
    selectedEl.innerText = newVal;

    setHistory((prev) => {
      const next = new Map(prev);
      const existing = next.get(selectedEl) || {
        idOrTag: getIdentifier(selectedEl),
        styles: {},
      };
      existing.newText = newVal;
      next.set(selectedEl, existing);
      return next;
    });
  };

  const applyTransform = (x: number, y: number) => {
    if (!selectedEl) return;
    setPosX(x);
    setPosY(y);

    // Only clean pixel-based transforms, preserving percent transforms like translateY(-100%)
    const currentTransform = selectedEl.style.transform || "";
    const cleanTransform = currentTransform
      .replace(/translateX\([-0-9.]+px\)/g, "")
      .replace(/translateY\([-0-9.]+px\)/g, "")
      .trim();

    const newTransform = `${cleanTransform} translateX(${x}px) translateY(${y}px)`.trim();
    applyStyle("transform", newTransform);
  };

  const handleResetCurrent = () => {
    if (!selectedEl) return;
    const origStyle = originalStylesRef.current.get(selectedEl);
    const origText = originalTextRef.current.get(selectedEl);

    if (origStyle !== undefined) selectedEl.setAttribute("style", origStyle);
    if (origText !== undefined) selectedEl.innerText = origText;

    setHistory((prev) => {
      const next = new Map(prev);
      next.delete(selectedEl);
      return next;
    });

    // Re-read
    setText(origText || "");
  };

  const getIdentifier = (el: HTMLElement) => {
    if (el.id) return `#${el.id}`;
    const classes = Array.from(el.classList).slice(0, 2).join(".");
    const tag = el.tagName.toLowerCase();
    return classes ? `${tag}.${classes}` : tag;
  };

  const handleCopySummary = () => {
    if (history.size === 0 && selectedEl) {
      // Copy single element
      const summary = `Element: ${getIdentifier(selectedEl)}
Text: "${text}"
Styles:
  font-size: ${fontSize}px;
  font-weight: ${fontWeight};
  transform: translateX(${posX}px) translateY(${posY}px);
  text-align: ${textAlign};
  letter-spacing: ${letterSpacing}px;
  line-height: ${lineHeight};
  opacity: ${opacity / 100};`;
      navigator.clipboard.writeText(summary);
    } else {
      let output = `// Visual Tweaks Summary (${history.size} element${history.size > 1 ? "s" : ""}):\n\n`;
      history.forEach((change) => {
        output += `Target: ${change.idOrTag}\n`;
        if (change.newText !== undefined) output += `  Text: "${change.newText}"\n`;
        output += `  Styles:\n`;
        Object.entries(change.styles).forEach(([k, v]) => {
          output += `    ${k}: ${v};\n`;
        });
        output += `\n`;
      });
      navigator.clipboard.writeText(output);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Hover outline overlay */}
      {isActive && hoveredEl && hoveredEl !== selectedEl && (
        <div
          className="pointer-events-none fixed z-40 border-2 border-dashed border-amber-400 bg-amber-400/10 transition-all duration-75"
          style={{
            top: hoveredEl.getBoundingClientRect().top,
            left: hoveredEl.getBoundingClientRect().left,
            width: hoveredEl.getBoundingClientRect().width,
            height: hoveredEl.getBoundingClientRect().height,
          }}
        >
          <span className="absolute -top-5 left-0 rounded bg-amber-500 text-black px-1.5 py-0.5 text-[10px] font-mono font-bold">
            {getIdentifier(hoveredEl)}
          </span>
        </div>
      )}

      {/* Selected element bounding box */}
      {isActive && selectedEl && (
        <div
          className="pointer-events-none fixed z-40 border-2 border-solid border-sky-400 bg-sky-400/10 shadow-[0_0_15px_rgba(56,189,248,0.5)] transition-all duration-75"
          style={{
            top: selectedEl.getBoundingClientRect().top,
            left: selectedEl.getBoundingClientRect().left,
            width: selectedEl.getBoundingClientRect().width,
            height: selectedEl.getBoundingClientRect().height,
          }}
        >
          <span className="absolute -top-6 left-0 rounded bg-sky-500 text-black px-2 py-0.5 text-[10px] font-mono font-bold flex items-center gap-1 shadow">
            <Sparkles className="w-3 h-3" />
            {getIdentifier(selectedEl)} ({Math.round(selectedEl.getBoundingClientRect().width)}×
            {Math.round(selectedEl.getBoundingClientRect().height)})
          </span>
        </div>
      )}

      {/* Persistent UI Dock in bottom-left */}
      <div
        id="visual-inspector-ui"
        className="fixed bottom-5 left-5 z-50 font-sans pointer-events-auto select-none"
      >
        {/* Toggle Pill when inactive or closed */}
        {!isActive ? (
          <button
            onClick={() => setIsActive(true)}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-4 py-2.5 shadow-2xl hover:scale-105 active:scale-95 transition-all text-xs font-bold tracking-wide border border-amber-300/40"
          >
            <MousePointer className="w-4 h-4" />
            <span>Click & Tweak Any Element</span>
          </button>
        ) : isMinimized ? (
          <div className="flex items-center gap-2 rounded-full bg-slate-900/95 text-white px-3 py-2 border border-sky-500/40 shadow-2xl backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-sky-300">Inspector Active</span>
            <button
              onClick={() => setIsMinimized(false)}
              className="p-1 hover:bg-white/10 rounded-full"
            >
              <ChevronUp className="w-4 h-4 text-white/80" />
            </button>
            <button
              onClick={() => setIsActive(false)}
              className="p-1 hover:bg-white/10 rounded-full text-white/60 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* Expanded Inspector Window */
          <div className="w-[360px] sm:w-[400px] rounded-2xl bg-[#090d16]/95 text-white border border-sky-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl p-4 flex flex-col gap-3 text-xs animate-in fade-in duration-150 max-h-[85vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold text-sm tracking-tight text-sky-400">
                  Visual Element Inspector
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(true)}
                  title="Minimize"
                  className="p-1 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setIsActive(false);
                    setSelectedEl(null);
                  }}
                  title="Exit Inspector"
                  className="p-1 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Hint / Selector status */}
            {!selectedEl ? (
              <div className="py-6 px-4 text-center bg-white/5 rounded-xl border border-dashed border-white/15 flex flex-col items-center gap-2 text-white/70">
                <MousePointer className="w-6 h-6 text-amber-400 animate-bounce" />
                <p className="font-medium text-white">Click any element on the page to tweak it!</p>
                <p className="text-[11px] text-white/50">
                  Text, titles, buttons, icons, or containers.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {/* Element Badge & Reset */}
                <div className="flex items-center justify-between bg-sky-950/40 p-2 rounded-xl border border-sky-500/20">
                  <div className="truncate max-w-[240px] font-mono text-[11px] text-sky-300 font-semibold">
                    {getIdentifier(selectedEl)}
                  </div>
                  <button
                    onClick={handleResetCurrent}
                    className="flex items-center gap-1 text-[11px] text-white/60 hover:text-rose-400 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* 1. Live Text Editing */}
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-medium text-white/70 flex items-center gap-1">
                    <Type className="w-3 h-3 text-amber-400" />
                    <span>Edit Text Content:</span>
                  </label>
                  <textarea
                    rows={2}
                    value={text}
                    onChange={(e) => applyText(e.target.value)}
                    placeholder="Type to change text live..."
                    className="w-full rounded-lg bg-black/50 border border-white/15 p-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-amber-400 resize-none font-sans"
                  />
                </div>

                {/* 2. Position Nudge (X & Y translation) */}
                <div className="flex flex-col gap-1.5 bg-white/5 p-2.5 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-white/70 flex items-center gap-1">
                      <Move className="w-3 h-3 text-sky-400" />
                      <span>Position Offset (X & Y):</span>
                    </span>
                    <span className="font-mono text-[10px] text-sky-300">
                      X: {posX}px | Y: {posY}px
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] text-white/50">Horizontal (X):</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => applyTransform(posX - 4, posY)}
                          className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded font-mono"
                        >
                          -4
                        </button>
                        <input
                          type="range"
                          min="-200"
                          max="200"
                          value={posX}
                          onChange={(e) => applyTransform(parseFloat(e.target.value), posY)}
                          className="w-full accent-sky-400 h-1 bg-white/20 rounded"
                        />
                        <button
                          onClick={() => applyTransform(posX + 4, posY)}
                          className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded font-mono"
                        >
                          +4
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] text-white/50">Vertical (Y):</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => applyTransform(posX, posY - 4)}
                          className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded font-mono"
                        >
                          -4
                        </button>
                        <input
                          type="range"
                          min="-200"
                          max="200"
                          value={posY}
                          onChange={(e) => applyTransform(posX, parseFloat(e.target.value))}
                          className="w-full accent-sky-400 h-1 bg-white/20 rounded"
                        />
                        <button
                          onClick={() => applyTransform(posX, posY + 4)}
                          className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded font-mono"
                        >
                          +4
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Typography Controls */}
                <div className="flex flex-col gap-2 bg-white/5 p-2.5 rounded-xl">
                  {/* Font Size */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span className="text-[11px] text-white/70">Font Size:</span>
                      <span className="font-mono text-amber-300 font-semibold">{fontSize}px</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const next = Math.max(8, fontSize - 1);
                          setFontSize(next);
                          applyStyle("font-size", `${next}px`);
                        }}
                        className="px-2 py-0.5 bg-white/10 hover:bg-white/20 rounded font-mono"
                      >
                        -1
                      </button>
                      <input
                        type="range"
                        min="10"
                        max="90"
                        value={fontSize}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          setFontSize(val);
                          applyStyle("font-size", `${val}px`);
                        }}
                        className="w-full accent-amber-400 h-1.5 bg-white/20 rounded"
                      />
                      <button
                        onClick={() => {
                          const next = fontSize + 1;
                          setFontSize(next);
                          applyStyle("font-size", `${next}px`);
                        }}
                        className="px-2 py-0.5 bg-white/10 hover:bg-white/20 rounded font-mono"
                      >
                        +1
                      </button>
                    </div>
                  </div>

                  {/* Font Weight */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span className="text-[11px] text-white/70">Weight:</span>
                      <span className="font-mono text-amber-300 font-semibold">{fontWeight}</span>
                    </div>
                    <div className="flex gap-1">
                      {["300", "400", "500", "600", "700", "800"].map((w) => (
                        <button
                          key={w}
                          onClick={() => {
                            setFontWeight(w);
                            applyStyle("font-weight", w);
                          }}
                          className={`flex-1 py-1 rounded text-[10px] font-mono transition-all ${
                            fontWeight === w
                              ? "bg-amber-400 text-black font-bold"
                              : "bg-white/10 hover:bg-white/20 text-white/80"
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text Alignment */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-white/70">Alignment:</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          setTextAlign("left");
                          applyStyle("text-align", "left");
                        }}
                        className={`p-1.5 rounded ${textAlign === "left" ? "bg-amber-400 text-black" : "bg-white/10 text-white/70"}`}
                        title="Align Left"
                      >
                        <AlignLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setTextAlign("center");
                          applyStyle("text-align", "center");
                        }}
                        className={`p-1.5 rounded ${textAlign === "center" ? "bg-amber-400 text-black" : "bg-white/10 text-white/70"}`}
                        title="Align Center"
                      >
                        <AlignCenter className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setTextAlign("right");
                          applyStyle("text-align", "right");
                        }}
                        className={`p-1.5 rounded ${textAlign === "right" ? "bg-amber-400 text-black" : "bg-white/10 text-white/70"}`}
                        title="Align Right"
                      >
                        <AlignRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Letter Spacing & Line Height */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Tracking:</span>
                        <span className="font-mono text-amber-300">{letterSpacing}px</span>
                      </div>
                      <input
                        type="range"
                        min="-3"
                        max="8"
                        step="0.5"
                        value={letterSpacing}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          setLetterSpacing(val);
                          applyStyle("letter-spacing", `${val}px`);
                        }}
                        className="w-full accent-amber-400 h-1 bg-white/20 rounded"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Line Height:</span>
                        <span className="font-mono text-amber-300">{lineHeight}</span>
                      </div>
                      <input
                        type="range"
                        min="0.7"
                        max="2.0"
                        step="0.05"
                        value={lineHeight}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          setLineHeight(val);
                          applyStyle("line-height", `${val}`);
                        }}
                        className="w-full accent-amber-400 h-1 bg-white/20 rounded"
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                  <button
                    onClick={handleCopySummary}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold py-2 hover:opacity-90 transition-all text-xs shadow-lg"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-black" />
                        <span>Copied All Changes!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>
                          Copy {history.size > 1 ? `${history.size} Changes` : "Changes to Code"}
                        </span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      if (selectedEl) {
                        applyStyle("display", "none");
                      }
                    }}
                    title="Hide / Delete this element"
                    className="p-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 transition-colors"
                  >
                    <EyeOff className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
