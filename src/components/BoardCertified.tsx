import Image from "next/image";
import styles from "./BoardCertified.module.css";

export default function BoardCertified() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        {/* Badge — real image from Figma */}
        <div className={styles.badgeWrap}>
          <Image
            src="/images/badge-board-certified.png"
            alt="Board Certified Specialist in Family Law"
            width={320}
            height={320}
            className={styles.certifiedImg}
          />
        </div>

        {/* Content */}
        <div className={styles.content}>
          <div className={styles.headingGroup}>
            <h2 className={styles.headingItalic}>
              Caring Representation Led By
            </h2>
            <span className={styles.headingGold}>Board-Certified Specialists</span>
          </div>

          <p className={styles.body}>
            When you are facing a divorce or another family law challenge in the Triangle area, it can
            seem like the world is falling apart around you. At Deer Designer Family Law, P.L.L.C., we
            understand the turmoil you are going through, and we are committed to guiding you
            toward the best resolution possible.
          </p>

          <p className={styles.body}>
            Our team of attorneys is led by Gray Deer Designer and Autumn Osbourne, both
            specialists with a board certification in family law from the North Carolina State Board of
            Legal Specialization, and includes other board-certified family law specialists as well. You
            can count on our depth of experience and dedication to excellence to help you through this
            difficult time.
          </p>

          <a href="#" className={styles.ctaBtn}>
            What Does It Mean To Be A Certified Family Law Specialist?
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#16191F" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
