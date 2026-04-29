import Image from "next/image";
import styles from "./Footer.module.css";

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Blog", href: "#" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Resources", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Schedule a Consultation", href: "#consultation" },
];

const familyLawLinks = [
  { label: "Divorce", href: "#" },
  { label: "High-Asset Divorce", href: "#" },
  { label: "Child Custody", href: "#" },
  { label: "Child Support", href: "#" },
  { label: "Property Division", href: "#" },
  { label: "Spousal Support", href: "#" },
  { label: "Prenuptial Agreements", href: "#" },
  { label: "Domestic Violence", href: "#" },
];

const estatePlanningLinks = [
  { label: "Will and Trust", href: "#" },
  { label: "Power of Attorney", href: "#" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div className={styles.mainInner}>
          {/* Logo + Socials */}
          <div className={styles.brand}>
            {/* Deer logo — real image from Figma */}
            <div className={styles.logoIcon}>
              <Image
                src="/images/logo-footer.png"
                alt="Deer Designer Family Law"
                width={120}
                height={120}
                className={styles.logoImg}
              />
            </div>

            {/* Social Icons */}
            <div className={styles.socials}>
              <a href="#" aria-label="Facebook" className={styles.socialIcon}>
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="18" cy="18" r="17.5" stroke="#C49E78"/>
                  <path d="M20 11H22V8H20C17.8 8 16 9.8 16 12V14H14V17H16V28H19V17H21.5L22 14H19V12C19 11.4 19.4 11 20 11Z" stroke="#C49E78" strokeWidth="0.8" fill="none"/>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className={styles.socialIcon}>
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="18" cy="18" r="17.5" stroke="#C49E78"/>
                  <path d="M11 14H14V26H11V14ZM12.5 13C11.7 13 11 12.3 11 11.5C11 10.7 11.7 10 12.5 10C13.3 10 14 10.7 14 11.5C14 12.3 13.3 13 12.5 13ZM16 14H19V15.3C19.5 14.5 20.5 13.7 22 13.7C24.8 13.7 25.5 15.5 25.5 18V26H22.5V18.5C22.5 17.4 22.5 16 21 16C19.5 16 19 17.2 19 18.4V26H16V14Z" stroke="#C49E78" strokeWidth="0.6" fill="none"/>
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className={styles.socialIcon}>
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="18" cy="18" r="17.5" stroke="#C49E78"/>
                  <path d="M27 13C27 13 26.7 11.2 25.9 10.4C24.9 9.4 23.8 9.4 23.3 9.3C21.1 9.2 18 9.2 18 9.2C18 9.2 14.9 9.2 12.7 9.3C12.2 9.4 11.1 9.4 10.1 10.4C9.3 11.2 9 13 9 13C9 13 8.7 15.1 8.7 17.2V19.1C8.7 21.2 9 23.3 9 23.3C9 23.3 9.3 25.1 10.1 25.9C11.1 26.9 12.4 26.8 12.9 26.9C15 27.1 18 27.1 18 27.1C18 27.1 21.1 27.1 23.3 27C23.8 26.9 24.9 26.9 25.9 25.9C26.7 25.1 27 23.3 27 23.3C27 23.3 27.3 21.2 27.3 19.1V17.2C27.3 15.1 27 13 27 13ZM15.5 22V13.5L22.5 17.8L15.5 22Z" stroke="#C49E78" strokeWidth="0.8" fill="none"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Nav Columns */}
          <div className={styles.navColumns}>
            {/* Quick Links */}
            <div className={styles.navCol}>
              <h4 className={styles.colHeading}>Quick Links</h4>
              <ul className={styles.navList}>
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={styles.navLink}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Family Law */}
            <div className={styles.navCol}>
              <h4 className={styles.colHeading}>Family Law</h4>
              <ul className={styles.navList}>
                {familyLawLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={styles.navLink}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Estate Planning */}
            <div className={styles.navCol}>
              <h4 className={styles.colHeading}>Estate Planning</h4>
              <ul className={styles.navList}>
                {estatePlanningLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={styles.navLink}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <div className={styles.bottomLeft}>
            <a href="#" className={styles.bottomLink}>Privacy Policy</a>
            <a href="#" className={styles.bottomLink}>Disclaimer</a>
          </div>
          <div className={styles.bottomRight}>
            <span className={styles.copyright}>© Deer Designer Family Law, P.L.L.C.</span>
            <span className={styles.credit}>Designed by Second Click Media</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
