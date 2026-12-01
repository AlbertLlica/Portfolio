"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import PageHeader from "@/components/PageHeader";

// label + control, so fields stay identifiable after the user starts typing
const Field = ({ id, label, optional, children, className = "" }) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    <label htmlFor={id} className="text-sm text-white/70">
      {label}
      {optional && <span className="text-white/40"> ({optional})</span>}
    </label>
    {children}
  </div>
);

const Contact = () => {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "51971461834"; // 🇵🇪 sin +

    const service = formData.service
      ? t(`contact.form.services.${formData.service}`)
      : "-";

    const text = [
      `${t("contact.whatsapp.greeting")} ${formData.firstName} ${formData.lastName}.`,
      "",
      `📧 ${t("contact.whatsapp.email")}: ${formData.email}`,
      `📱 ${t("contact.whatsapp.phone")}: ${formData.phone || "-"}`,
      `🛠 ${t("contact.whatsapp.service")}: ${service}`,
      "",
      `💬 ${t("contact.whatsapp.message")}:`,
      formData.message,
    ].join("\n");

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };
  const info = [
    {
      icon: <FaPhoneAlt />,
      title: t("contact.info.phone"),
      description: "(+51) 971 461 834",
      href: "tel:+51971461834",
    },
    {
      icon: <FaEnvelope />,
      title: t("contact.info.email"),
      description: "albertllica@gmail.com",
      href: "mailto:albertllica@gmail.com",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: t("contact.info.address"),
      description: "Arequipa, Perú",
    },
  ];

  const update = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 1, duration: 0.4, ease: "easeIn" } }}
      className="py-10 xl:py-16"
    >
      <div className="container mx-auto">
        <PageHeader
          eyebrow={t("pages.contact.eyebrow")}
          title={t("contact.form.heading")}
          subtitle={t("contact.form.paragraph")}
        />

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-8 xl:gap-12 items-start">
          {/* FORM */}
          <form onSubmit={handleWhatsAppSubmit} className="card p-6 sm:p-8 xl:p-10 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field id="firstName" label={t("contact.form.firstName")}>
                <Input id="firstName" value={formData.firstName} onChange={update("firstName")} autoComplete="given-name" required />
              </Field>
              <Field id="lastName" label={t("contact.form.lastName")}>
                <Input id="lastName" value={formData.lastName} onChange={update("lastName")} autoComplete="family-name" required />
              </Field>
              <Field id="email" label={t("contact.form.email")}>
                <Input id="email" type="email" value={formData.email} onChange={update("email")} autoComplete="email" required />
              </Field>
              <Field id="phone" label={t("contact.form.phone")} optional={t("contact.form.optional")}>
                <Input id="phone" type="tel" value={formData.phone} onChange={update("phone")} autoComplete="tel" />
              </Field>
            </div>

            <Field id="service" label={t("contact.form.servicesLabel")} optional={t("contact.form.optional")}>
              <Select onValueChange={(value) => setFormData({ ...formData, service: value })}>
                <SelectTrigger id="service" className="w-full">
                  <SelectValue placeholder={t("contact.form.servicePlaceholder")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>{t("contact.form.servicesLabel")}</SelectLabel>
                    <SelectItem value="web">{t("contact.form.services.web")}</SelectItem>
                    <SelectItem value="mobile">{t("contact.form.services.mobile")}</SelectItem>
                    <SelectItem value="ui">{t("contact.form.services.ui")}</SelectItem>
                    <SelectItem value="other">{t("contact.form.services.other")}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field id="message" label={t("contact.form.messageLabel")}>
              <Textarea
                id="message"
                className="h-[180px]"
                placeholder={t("contact.form.message")}
                value={formData.message}
                onChange={update("message")}
                required
              />
            </Field>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Button type="submit" size="md" className="w-full sm:w-auto">
                <FaWhatsapp className="text-lg" aria-hidden="true" />
                {t("contact.form.send")}
              </Button>
              <p className="text-sm text-white/50">{t("contact.form.whatsappNote")}</p>
            </div>
          </form>

          {/* INFO */}
          <ul className="flex flex-col gap-4">
            {info.map((item, index) => {
              const content = (
                <>
                  <span className="w-12 h-12 flex-shrink-0 rounded-xl bg-accent/10 text-accent flex items-center justify-center text-xl" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="flex flex-col min-w-0">
                    <span className="text-sm text-white/50">{item.title}</span>
                    <span className="font-primary text-white break-all">{item.description}</span>
                  </span>
                </>
              );
              return (
                <li key={index}>
                  {item.href ? (
                    <a href={item.href} className="card p-5 flex items-center gap-4 hover:border-accent/50 transition-colors">
                      {content}
                    </a>
                  ) : (
                    <div className="card p-5 flex items-center gap-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
