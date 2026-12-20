import PageHeader from "../PageHeader";
import ContactDetails from "./ContactDetails";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="pb-16 sm:pb-20">
      <div>
        <PageHeader
          eyebrow="Contact"
          title="Let's start a conversation."
          description="Tell me a little about what you're working on. A few lines is plenty."
        />
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:gap-14">
        <div className="rounded-2xl border border-foreground/10 bg-background/40 p-6 sm:p-8">
          <ContactForm />
        </div>
        <ContactDetails />
      </div>
    </section>
  );
}
