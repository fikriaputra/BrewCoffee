import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-10 lg:pt-16">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/images/hero/bg-coffee.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pt-32 sm:px-6 lg:px-8">
        <HeroContent />
      </div>
    </section>
  );
}