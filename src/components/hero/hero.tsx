import type { Dictionary } from "@/i18n";
import { Button } from "../ui/button";
import { ProfileCard } from "./profile-card";
import { PhotoCard } from "./photo-card";
import { BrandsCard } from "./brands-card";
import { SocialsCard } from "./socials-card";

interface HeroProps {
  dictionary: Dictionary;
}

export function Hero({ dictionary }: HeroProps) {
  return (
    <section className="flex flex-col lg:flex-row items-start justify-between gap-12 px-8 lg:px-16 py-12 lg:py-20 pt-24 lg:pt-28 max-w-7xl mx-auto w-full">
      {/* Left side */}
      <div className="flex flex-col gap-8 max-w-xl shrink-0">
        {/* Available badge */}
        <div className="glass-card flex items-center gap-2 rounded-full px-4 py-2 w-fit">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
          <span className="text-xs font-semibold tracking-wider">
            {dictionary.hero.availableForWork}
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
          {dictionary.hero.greeting}
          <br />
          {dictionary.hero.role}
          <sup className="text-2xl lg:text-3xl align-top">&copy;</sup>
        </h1>

        {/* Description */}
        <p className="text-base text-foreground/55 leading-relaxed max-w-md">
          {dictionary.hero.description}
        </p>

        {/* CTA */}
        <div>
          <Button>{dictionary.hero.contactUs}</Button>
        </div>
      </div>

      {/* Right side - Bento grid */}
      <div className="grid grid-cols-[1fr_1fr] grid-rows-[auto_auto] gap-3 w-full max-w-md lg:max-w-lg">
        <ProfileCard dictionary={dictionary} />
        <PhotoCard />
        <BrandsCard dictionary={dictionary} />
        <div className="flex items-center justify-center">
          <SocialsCard />
        </div>
      </div>
    </section>
  );
}
