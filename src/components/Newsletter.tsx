import styles from "./Newsletter.module.css";

export default function Newsletter() {
  return (
    <section className={styles.section} id="newsletter">
      <div className={styles.inner}>
        {/* Left: Content */}
        <div className={styles.content}>
          <p className={styles.label}>Newsletter Signup</p>
          <h2 className={styles.heading}>
            <em>Ex Files featuring </em>
            <span className={styles.headingGold}>Pour Decisions</span>
          </h2>

          <ul className={styles.bulletList}>
            <li>Stay up to date on changes in North Carolina law</li>
            <li>Get specialist legal insights to your most pressing family law questions</li>
            <li>Access exclusive guides and resources you won&apos;t find anywhere else</li>
          </ul>

          <p className={styles.footnote}>
            <em>
              And for a fun twist: don&apos;t miss our &ldquo;Pour Decisions&rdquo; section, featuring wine tips from
              our lawyer-wine specialist Deer Designer!
            </em>
          </p>
        </div>

        {/* Right: Form */}
        <div className={styles.form}>
          <div className={styles.formGroup}>
            <input
              type="text"
              placeholder="Enter your Name"
              className={styles.input}
              id="newsletter-name"
              name="name"
            />
          </div>
          <div className={styles.formGroup}>
            <input
              type="email"
              placeholder="Enter your Email"
              className={styles.input}
              id="newsletter-email"
              name="email"
            />
          </div>
          <button type="submit" className={styles.submitBtn}>
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}
