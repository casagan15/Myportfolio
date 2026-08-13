import Button from "../ui/Button";

export default function CTA() {
  return (
    <section className="flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-6xl rounded-2xl bg-white p-16 text-center shadow-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
          Need help building something?
        </h1>

        <p className="text-black text-lg max-w-2xl mx-auto mb-10">
          Whether you're searching for a dedicated partner to develop your
          project or simply need expert support, I'm here to help.
        </p>

        <Button href="#contact" variant="primary">
          Get in Touch
        </Button>
      </div>
    </section>
  );
}