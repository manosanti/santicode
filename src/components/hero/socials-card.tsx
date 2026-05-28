const socials = [
  { name: "Figma", color: "bg-red-500/80", icon: "F" },
  { name: "LinkedIn", color: "bg-blue-600/80", icon: "in" },
  { name: "Dribbble", color: "bg-pink-500/80", icon: "D" },
  { name: "Pinterest", color: "bg-red-600/80", icon: "P" },
  { name: "Behance", color: "bg-blue-500/80", icon: "Be" },
  { name: "X", color: "bg-foreground/80", icon: "X" },
];

export function SocialsCard() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {socials.map((social) => (
        <a
          key={social.name}
          href="#"
          className="w-12 h-12 rounded-xl glass-card flex items-center justify-center hover:scale-110 transition-all duration-200"
          aria-label={social.name}
        >
          <div
            className={`w-8 h-8 ${social.color} rounded-lg flex items-center justify-center shadow-sm`}
          >
            <span className="text-white text-[10px] font-bold">
              {social.icon}
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
