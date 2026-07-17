export default function BackgroundGlow() {
  return (
    <>
      <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="absolute right-20 bottom-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-[160px]" />

      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[180px]" />
    </>
  );
}