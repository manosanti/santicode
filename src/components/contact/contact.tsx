import type { Dictionary } from "@/i18n";
import { Button } from "../ui/button";

interface ContactProps {
  dictionary: Dictionary;
}

export function Contact({ dictionary }: ContactProps) {
  return (
    <section className="px-8 lg:px-16 py-12 lg:py-16">
      <div className="rounded-2xl bg-gradient-to-br from-purple-100/60 via-white/40 to-purple-200/40 border border-white/50 p-8 lg:p-12">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold">
            {dictionary.contact.title}
          </h2>
          <p className="text-sm text-foreground/50 max-w-lg">
            {dictionary.contact.subtitle}
          </p>

          <form className="w-full flex flex-col gap-4 mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={dictionary.contact.name}
                className="glass-input rounded-xl px-5 py-3.5 text-sm outline-none focus:border-foreground/20 transition-colors placeholder:text-foreground/35"
              />
              <input
                type="email"
                placeholder={dictionary.contact.email}
                className="glass-input rounded-xl px-5 py-3.5 text-sm outline-none focus:border-foreground/20 transition-colors placeholder:text-foreground/35"
              />
            </div>
            <textarea
              placeholder={dictionary.contact.message}
              rows={5}
              className="glass-input rounded-xl px-5 py-3.5 text-sm outline-none focus:border-foreground/20 transition-colors resize-none placeholder:text-foreground/35"
            />
            <Button className="w-full">{dictionary.contact.submit}</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
