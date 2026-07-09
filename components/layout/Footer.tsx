import Link from "next/link";
import { NAV_LINKS, BRAND_NAME, CONTACT_INFO, BRAND_NAME_TAMIL } from "@/lib/constants";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <span className={styles.goldText}>VVM</span>
              <span className={styles.whiteText}>CONSTRUCTION</span>
            </Link>
            <p className={styles.tamilName}>{BRAND_NAME_TAMIL}</p>
            <p className={styles.description}>
              Chennai&apos;s leading premium construction partner. Crafting bespoke residential villas, independent luxury homes, and sophisticated commercial structures.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.linksCol}>
            <h4 className={styles.heading}>Explore</h4>
            <ul className={styles.links}>
              {NAV_LINKS.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link} data-hover="magnetic">
                    {link.label}
                    <ArrowUpRight size={14} className={styles.iconShift} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Part 2 */}
          <div className={styles.linksCol}>
            <h4 className={styles.heading}>Pages</h4>
            <ul className={styles.links}>
              {NAV_LINKS.slice(4).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link} data-hover="magnetic">
                    {link.label}
                    <ArrowUpRight size={14} className={styles.iconShift} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className={styles.contactCol}>
            <h4 className={styles.heading}>Head Office</h4>
            <div className={styles.contactDetails}>
              <div className={styles.detailItem}>
                <MapPin size={18} className={styles.goldIcon} />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div className={styles.detailItem}>
                <Phone size={18} className={styles.goldIcon} />
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}>
                  {CONTACT_INFO.phone}
                </a>
              </div>
              <div className={styles.detailItem}>
                <Mail size={18} className={styles.goldIcon} />
                <a href={`mailto:${CONTACT_INFO.email}`}>
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className={styles.detailItem}>
                <Clock size={18} className={styles.goldIcon} />
                <span>{CONTACT_INFO.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <Link href="/privacy-policy" className={styles.legalLink}>Privacy Policy</Link>
            <span className={styles.dot}>&bull;</span>
            <Link href="/terms" className={styles.legalLink}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
