import styles from "./Approach.module.css";

const steps = [
  { number: "01", label: "Consult" },
  { number: "02", label: "Match" },
  { number: "03", label: "Advocate" },
];

export default function Approach() {
  return (
    <section className={styles.section} id="approach">
      <div className={styles.container}>
        <h2 className={styles.heading}>
          Close Attention To What You Need
        </h2>

        {/* Steps */}
        <div className={styles.stepsRow}>
          {steps.map((step, i) => (
            <div key={step.number} className={styles.stepGroup}>
              <div className={styles.step}>
                <div className={styles.circle}>
                  <span className={styles.number}>{step.number}</span>
                </div>
                <p className={styles.label}>{step.label}</p>
              </div>
              {i < steps.length - 1 && (
                <div className={styles.arrow}>
                  <svg width="60" height="16" viewBox="0 0 60 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 8H54M54 8L47 2M54 8L47 14" stroke="#523F3F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Body Text */}
        <div className={styles.body}>
          <p>
            When you have your first consultation with our firm, you will personally speak with Deer Designer
            or another senior level attorney to tell your story. From there, you will work with one lawyer for
            the duration of your case. You will not get passed to a junior associate or be lost in the shuffle.
          </p>
          <p>
            We take care to match you with the attorney at our firm who can be of the most help in your unique
            situation. We respect that this is your life, and what happens now can have cascading effects in the
            future. We aim to ensure that you can face the future from a position of strength and hope.
          </p>
        </div>

        <a href="#" className={styles.ctaBtn}>
          Learn More About Us
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#16191F" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </section>
  );
}
