import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {/* Background image overlay */}
      <div className={styles.bgImage} />
      <div className={styles.bgGradient} />

      {/* Decorative arcs — exact SVG paths from Figma */}
      <svg className={styles.arcLeft} width="187" height="693" viewBox="0 0 187 693" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M-298.502 -71.1699C-540.155 -71.1699 -736.053 126.746 -736.053 370.888C-736.053 615.028 -540.155 812.944 -298.502 812.944C-566.637 812.944 -784 593.339 -784 322.443C-784 51.546 -566.637 -168.056 -298.502 -168.056C-30.367 -168.056 187 51.546 187 322.443C187 593.339 -30.367 812.944 -298.502 812.944C-56.8492 812.944 139.049 615.028 139.049 370.888C139.049 126.746 -56.8492 -71.1699 -298.502 -71.1699Z" fill="#C49E78" fillOpacity="0.2"/>
      </svg>
      <svg className={styles.arcRight} width="152" height="693" viewBox="0 0 152 693" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M485.498 725.058C243.845 725.058 47.9473 527.142 47.9473 283C47.9473 38.8596 243.845 -159.056 485.498 -159.056C217.363 -159.056 0 60.5489 0 331.445C0 602.342 217.363 821.944 485.498 821.944C753.633 821.944 971 602.342 971 331.445C971 60.5489 753.633 -159.056 485.498 -159.056C727.151 -159.056 923.049 38.8596 923.049 283C923.049 527.142 727.151 725.058 485.498 725.058Z" fill="#C49E78" fillOpacity="0.2"/>
      </svg>

      {/* Card — left-aligned matching Figma */}
      <div className={styles.card}>
        <div className={styles.cardContent}>
          {/* Headline */}
          <h1 className={styles.heading}>
            <span className={styles.headingItalic}>Your Future </span>
            <span className={styles.headingGold}>Starts Here</span>
          </h1>

          {/* Subtitle */}
          <p className={styles.subtitle}>
            Divorce &amp; Family Law Attorneys Serving Durham, Raleigh, Cary, the Triangle,
            and Throughout North Carolina.
          </p>

          {/* Badge */}
          <p className={styles.badge}>
            ★ Led By Board Certified Specialists In Family Law ★
          </p>

          {/* Buttons */}
          <div className={styles.buttons}>
            <a href="tel:9196269148" className={styles.btnCallNow}>
              Call Now
              <svg className={styles.arrowIcon} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#16191F" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#consultation" className={styles.btnSchedule}>
              Schedule a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
