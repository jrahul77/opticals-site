export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = (content || "").split(/\n\n+/);

  return (
    <div className="space-y-6 text-[#52525B] leading-relaxed">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-display text-xl sm:text-2xl font-semibold text-[#111214] tracking-[-0.02em] pt-6 border-t border-[#E4E4E7] first:border-t-0 first:pt-0"
            >
              {trimmed.replace(/^##\s+/, "")}
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="font-display text-lg font-semibold text-[#111214] tracking-[-0.01em]"
            >
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }

        const lines = trimmed.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul key={idx} className="space-y-2.5 text-sm sm:text-[15px] pl-1">
              {lines.map((l, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] mt-2 shrink-0" />
                  <span>{l.trim().replace(/^-\s+/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-sm sm:text-[15px] whitespace-pre-line leading-relaxed">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}
