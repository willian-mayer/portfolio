export default function EmptySlot({ label, ratio }: { label: string; ratio: string }) {
  return (
    <div
      className={`${ratio} flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-center text-sm text-neutral-500`}
    >
      <span className="font-medium text-neutral-400">{label}</span>
      <span className="text-xs">Add the link in src/data/portfolio.ts</span>
    </div>
  );
}
