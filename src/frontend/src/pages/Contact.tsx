import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ContactFormData } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Palette,
  Phone,
  Send,
  Settings,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const contactDetails = [
  {
    icon: Phone,
    label: "Toll-Free Helpline",
    value: "1800-209-9009",
    href: "tel:18002099009",
    badge: "Free",
  },
  {
    icon: Mail,
    label: "Email Support",
    value: "customercare@nerolac.com",
    href: "mailto:customercare@nerolac.com",
    badge: null,
  },
  {
    icon: MapPin,
    label: "Headquarters",
    value:
      "Kansai Nerolac Paints Ltd, Nerolac House, Ganpatrao Kadam Marg, Lower Parel, Mumbai 400013",
    href: "https://maps.google.com/?q=Kansai+Nerolac+Paints+Lower+Parel+Mumbai",
    badge: null,
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Monday – Saturday: 9:00 AM – 6:00 PM IST",
    href: "#",
    badge: null,
  },
];

const quickLinks = [
  {
    icon: Palette,
    title: "Explore Products",
    description:
      "Browse our full range of interior & exterior paint collections.",
    href: "/",
    cta: "View Products",
  },
  {
    icon: Palette,
    title: "Color Inspiration",
    description:
      "Discover thousands of shades and create your perfect palette.",
    href: "/colors",
    cta: "Explore Colors",
  },
  {
    icon: Settings,
    title: "Expert Services",
    description:
      "Book painting services, colour consultations and home visits.",
    href: "/services",
    cta: "Book a Service",
  },
];

const emptyForm: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  city: "",
  inquiryType: "general",
  subject: "",
  message: "",
};

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

function validateForm(form: ContactFormData): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Full name is required.";
  if (!form.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (form.phone && !/^[6-9]\d{9}$/.test(form.phone.replace(/\s|-/g, ""))) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }
  if (!form.subject.trim()) errors.subject = "Subject is required.";
  if (!form.message.trim()) errors.message = "Message is required.";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof ContactFormData, boolean>>
  >({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const newErrors = validateForm({ ...form, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: newErrors[field] }));
    }
  };

  const handleBlur = (field: keyof ContactFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validateForm(form);
    setErrors((prev) => ({ ...prev, [field]: newErrors[field] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = Object.keys(emptyForm).reduce<
      Record<keyof ContactFormData, boolean>
    >(
      (acc, k) => {
        acc[k as keyof ContactFormData] = true;
        return acc;
      },
      {} as Record<keyof ContactFormData, boolean>,
    );
    setTouched(allTouched);
    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setForm(emptyForm);
    setErrors({});
    setTouched({});
    toast.success("Thank you! We will get back to you within 24 hours.");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-card border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-body font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-5">
              Contact Nerolac
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-5 leading-tight">
              Get in Touch
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-xl mx-auto">
              Have a question about our products, need expert colour advice, or
              want to book a service? Our team is here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 xl:gap-16">
            {/* Contact Form — Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="lg:col-span-3"
            >
              <div className="bg-card rounded-2xl p-8 shadow-subtle border border-border/50">
                <h2 className="text-2xl font-display font-bold text-foreground mb-1">
                  Send Us a Message
                </h2>
                <p className="text-muted-foreground font-body text-sm mb-7">
                  Fill in the form below and we'll get back to you shortly.
                </p>
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="name"
                        className="font-body text-sm font-medium"
                      >
                        Full Name <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="name"
                        placeholder="Ravi Kumar"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        onBlur={() => handleBlur("name")}
                        aria-invalid={!!errors.name}
                        className={
                          errors.name
                            ? "border-primary focus-visible:ring-primary/40"
                            : ""
                        }
                        data-ocid="contact.name_input"
                      />
                      {errors.name && (
                        <p
                          className="text-primary text-xs font-body"
                          data-ocid="contact.name.field_error"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="font-body text-sm font-medium"
                      >
                        Email Address <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="ravi@example.com"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        aria-invalid={!!errors.email}
                        className={
                          errors.email
                            ? "border-primary focus-visible:ring-primary/40"
                            : ""
                        }
                        data-ocid="contact.email_input"
                      />
                      {errors.email && (
                        <p
                          className="text-primary text-xs font-body"
                          data-ocid="contact.email.field_error"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="phone"
                        className="font-body text-sm font-medium"
                      >
                        Phone Number{" "}
                        <span className="text-muted-foreground font-normal">
                          (Optional)
                        </span>
                      </Label>
                      <Input
                        id="phone"
                        placeholder="9876543210"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        onBlur={() => handleBlur("phone")}
                        aria-invalid={!!errors.phone}
                        className={
                          errors.phone
                            ? "border-primary focus-visible:ring-primary/40"
                            : ""
                        }
                        data-ocid="contact.phone_input"
                      />
                      {errors.phone && (
                        <p
                          className="text-primary text-xs font-body"
                          data-ocid="contact.phone.field_error"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* City */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="city"
                        className="font-body text-sm font-medium"
                      >
                        City{" "}
                        <span className="text-muted-foreground font-normal">
                          (Optional)
                        </span>
                      </Label>
                      <Input
                        id="city"
                        placeholder="Mumbai"
                        value={form.city}
                        onChange={(e) => handleChange("city", e.target.value)}
                        data-ocid="contact.city_input"
                      />
                    </div>
                  </div>

                  {/* Inquiry Type */}
                  <div className="space-y-1.5">
                    <Label className="font-body text-sm font-medium">
                      Inquiry Type
                    </Label>
                    <Select
                      value={form.inquiryType}
                      onValueChange={(v) => handleChange("inquiryType", v)}
                    >
                      <SelectTrigger data-ocid="contact.inquiry_type_select">
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General</SelectItem>
                        <SelectItem value="product">
                          Product Information
                        </SelectItem>
                        <SelectItem value="dealer">Dealer Inquiry</SelectItem>
                        <SelectItem value="service">Service Request</SelectItem>
                        <SelectItem value="feedback">
                          Complaints &amp; Feedback
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="subject"
                      className="font-body text-sm font-medium"
                    >
                      Subject <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="subject"
                      placeholder="How can we help you?"
                      value={form.subject}
                      onChange={(e) => handleChange("subject", e.target.value)}
                      onBlur={() => handleBlur("subject")}
                      aria-invalid={!!errors.subject}
                      className={
                        errors.subject
                          ? "border-primary focus-visible:ring-primary/40"
                          : ""
                      }
                      data-ocid="contact.subject_input"
                    />
                    {errors.subject && (
                      <p
                        className="text-primary text-xs font-body"
                        data-ocid="contact.subject.field_error"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="font-body text-sm font-medium"
                    >
                      Message <span className="text-primary">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your requirement…"
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      onBlur={() => handleBlur("message")}
                      aria-invalid={!!errors.message}
                      className={`resize-none${errors.message ? " border-primary focus-visible:ring-primary/40" : ""}`}
                      data-ocid="contact.message_textarea"
                    />
                    {errors.message && (
                      <p
                        className="text-primary text-xs font-body"
                        data-ocid="contact.message.field_error"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="w-full gradient-brand text-white rounded-full font-semibold hover:opacity-90 transition-smooth"
                    data-ocid="contact.submit_button"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded-full border-2 border-white/50 border-t-white animate-spin" />
                        Sending…
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-4 w-4" />
                        Send Message
                      </span>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info — Right */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Heading */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-2">
                  Contact Information
                </h2>
                <p className="text-muted-foreground font-body text-sm">
                  Reach us directly — our experts are ready to assist you.
                </p>
              </div>

              {/* Details */}
              <div className="space-y-5">
                {contactDetails.map((detail) => (
                  <div key={detail.label} className="flex gap-4 items-start">
                    <div className="w-11 h-11 rounded-xl gradient-brand flex items-center justify-center flex-shrink-0 shadow-sm">
                      <detail.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                          {detail.label}
                        </p>
                        {detail.badge && (
                          <Badge
                            variant="secondary"
                            className="text-[10px] px-1.5 py-0 h-4"
                          >
                            {detail.badge}
                          </Badge>
                        )}
                      </div>
                      <a
                        href={detail.href}
                        target={
                          detail.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          detail.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="text-foreground font-body font-medium hover:text-primary transition-smooth text-sm leading-relaxed"
                      >
                        {detail.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider + tagline */}
              <div className="pt-6 border-t border-border">
                <p className="text-sm font-body text-muted-foreground leading-relaxed">
                  Nerolac has been transforming spaces across India for over 100
                  years. We're committed to delivering the perfect finish —
                  every time.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-muted/40 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">
              Explore Nerolac
            </h2>
            <p className="text-muted-foreground font-body">
              Discover our products, colours, and expert services.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickLinks.map((link, i) => (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                data-ocid={`contact.quick_link.item.${i + 1}`}
              >
                <Link
                  to={link.href as "/" | "/colors" | "/services"}
                  className="group flex flex-col h-full bg-card rounded-2xl p-7 border border-border/60 hover:border-primary/30 hover:shadow-md transition-smooth"
                >
                  <div className="w-12 h-12 rounded-xl gradient-brand flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                    <link.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground mb-2 group-hover:text-primary transition-smooth">
                    {link.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm flex-1 mb-5">
                    {link.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-primary text-sm font-body font-semibold group-hover:gap-2.5 transition-all duration-200">
                    {link.cta} <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
