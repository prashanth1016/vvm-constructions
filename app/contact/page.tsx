"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { CONTACT_INFO } from "@/lib/constants";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import styles from "./ContactPage.module.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    category: "Luxury House",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, send data to backend. Since this is frontend only:
    setSubmitted(true);
  };

  return (
    <div className={styles.contactPage}>
      <div className="concrete-overlay" />
      <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.02 }} />

      {/* Header Banner */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <motion.span 
            className={styles.sub}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            INQUIRIES
          </motion.span>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Contact Our Chennai <span className={styles.gold}>Headquarters</span>
          </motion.h1>
        </div>
      </section>

      {/* Interactive Form & Info Grid */}
      <section className={styles.gridSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* Left: Inquiry Form */}
            <div className={styles.formCol}>
              <GlassCard className={styles.formCard} glow>
                <h3 className={styles.formHeading}>Project Inquiry Form</h3>
                
                {submitted ? (
                  <motion.div 
                    className={styles.successBlock}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <h4 className={styles.successHeading}>Thank You!</h4>
                    <p className={styles.successDesc}>
                      Your message has been logged. Our structural design team will reach out to you within 24 hours with feasibility advice.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Full Name</label>
                      <input 
                        type="text" 
                        required 
                        className={styles.input} 
                        placeholder="E.g. Senthil Kumar"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className={styles.row}>
                      <div className={styles.inputGroup}>
                        <label className={styles.label}>Phone Number</label>
                        <input 
                          type="tel" 
                          required 
                          className={styles.input} 
                          placeholder="E.g. +91 98408 57047"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                      <div className={styles.inputGroup}>
                        <label className={styles.label}>Email Address</label>
                        <input 
                          type="email" 
                          required 
                          className={styles.input} 
                          placeholder="E.g. info@srivvm.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Project Scope</label>
                      <select 
                        className={styles.select}
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        <option>Luxury House</option>
                        <option>Independent Villa</option>
                        <option>Commercial Complex</option>
                        <option>Structural Consultancy</option>
                        <option>Renovation Work</option>
                      </select>
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Message Details</label>
                      <textarea 
                        required 
                        rows={4} 
                        className={styles.textarea} 
                        placeholder="Mention plot measurements, locality in Chennai, and target budget details..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    <MagneticButton style={{ width: "100%" }}>
                      <button type="submit" className={styles.submitBtn}>
                        <span>Submit Project Brief</span>
                        <Send size={16} />
                      </button>
                    </MagneticButton>
                  </form>
                )}
              </GlassCard>
            </div>

            {/* Right: Contact Parameters */}
            <div className={styles.infoCol}>
              <div className={styles.infoDetails}>
                <div className={styles.detailCard}>
                  <MapPin size={24} className={styles.goldIcon} />
                  <div>
                    <h4 className={styles.detailHeading}>Office Location</h4>
                    <p className={styles.detailText}>{CONTACT_INFO.address}</p>
                  </div>
                </div>

                <div className={styles.detailCard}>
                  <Phone size={24} className={styles.goldIcon} />
                  <div>
                    <h4 className={styles.detailHeading}>Direct Line</h4>
                    <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`} className={styles.link}>
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className={styles.detailCard}>
                  <Mail size={24} className={styles.goldIcon} />
                  <div>
                    <h4 className={styles.detailHeading}>Digital Inquiries</h4>
                    <a href={`mailto:${CONTACT_INFO.email}`} className={styles.link}>
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className={styles.detailCard}>
                  <Clock size={24} className={styles.goldIcon} />
                  <div>
                    <h4 className={styles.detailHeading}>Business Hours</h4>
                    <p className={styles.detailText}>{CONTACT_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Embed Mock */}
      <section className={styles.mapSection}>
        <div className={styles.container}>
          <div className={styles.mapFrame}>
            {/* We display a premium dark-themed mock map with a subtle grid overlay to match our aesthetic */}
            <div className={styles.mapGridOverlay} />
            <div className={styles.mapPinIndicator}>
              <div className={styles.pinPulse} />
              <MapPin size={36} className={styles.bigMapPin} />
              <div className={styles.pinLabel}>VVM Head Office</div>
            </div>
            <p className={styles.mapPlaceholderText}>
              Madipakkam, Chennai - 600117, Tamil Nadu
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
