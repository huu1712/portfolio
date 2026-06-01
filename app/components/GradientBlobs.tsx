export default function GradientBlobs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className="animate-float-blob absolute -top-32 -left-32 h-[34rem] w-[34rem] rounded-full opacity-[0.22] blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, var(--accent), transparent 60%)",
        }}
      />
      <div
        className="animate-float-blob absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full opacity-[0.18] blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, #6366f1, transparent 60%)",
          animationDelay: "-6s",
        }}
      />
      <div
        className="animate-float-blob absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full opacity-[0.16] blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #ec4899, transparent 60%)",
          animationDelay: "-12s",
        }}
      />
    </div>
  );
}
