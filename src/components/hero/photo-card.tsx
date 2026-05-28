export function PhotoCard() {
  return (
    <div className="rounded-2xl overflow-hidden w-full h-full min-h-[200px] border border-white/40 shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/profile.jpg"
        alt="Profile photo"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
