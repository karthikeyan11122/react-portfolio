import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { CONTACT } from "../constants";

const items = [
  { icon: FaMapMarkerAlt, label: "Address", value: CONTACT.address, href: null },
  { icon: FaPhoneAlt, label: "Phone", value: CONTACT.phoneNo, href: `tel:${CONTACT.phoneNo.replace(/\s/g, "")}` },
  { icon: FaEnvelope, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
];

export const Contact = () => {
  return (
    <section id="contact" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">Contact</p>
          <h2 className="section-title mt-3 text-3xl font-bold text-white sm:text-4xl">Let’s Work Together</h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-300">
            Open to full-stack opportunities, collaborations, and product-focused development work.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass h-full rounded-2xl p-6 text-center shadow-card"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Icon />
                </div>
                <p className="text-sm uppercase tracking-widest text-neutral-400">{item.label}</p>
                <p className="mt-2 break-words text-base text-white">{item.value}</p>
              </motion.div>
            );

            return item.href ? (
              <a key={item.label} href={item.href} className="block">
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
