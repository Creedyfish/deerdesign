import styles from "./TopBar.module.css";

export default function TopBar() {
  return (
    <div className={styles.topbar}>
      <div className={styles.inner}>
        {/* Social Icons — left side */}
        <div className={styles.socials}>
          {/* Facebook */}
          <a href="#" aria-label="Facebook" className={styles.socialLink}>
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0.5" y="0.5" width="27" height="27" rx="13.5" stroke="#C49E78"/>
              <path d="M15.5 9.5H17V7H15C13.343 7 12 8.343 12 10V11.5H10.5V14H12V21H14.5V14H16.5L17 11.5H14.5V10C14.5 9.724 14.724 9.5 15 9.5H15.5Z" stroke="#C49E78" strokeWidth="1" fill="none"/>
            </svg>
          </a>
          {/* LinkedIn */}
          <a href="#" aria-label="LinkedIn" className={styles.socialLink}>
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0.5" y="0.5" width="27" height="27" rx="13.5" stroke="#C49E78"/>
              <path d="M9 11.5H11.5V19H9V11.5ZM10.25 10.5C9.56 10.5 9 9.94 9 9.25C9 8.56 9.56 8 10.25 8C10.94 8 11.5 8.56 11.5 9.25C11.5 9.94 10.94 10.5 10.25 10.5ZM13 11.5H15.4V12.6H15.44C15.78 11.98 16.58 11.32 17.78 11.32C20.3 11.32 20.78 13 20.78 15.16V19H18.28V15.66C18.28 14.74 18.26 13.56 17 13.56C15.72 13.56 15.5 14.56 15.5 15.6V19H13V11.5Z" stroke="#C49E78" strokeWidth="0.8" fill="none"/>
            </svg>
          </a>
          {/* YouTube */}
          <a href="#" aria-label="YouTube" className={styles.socialLink}>
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0.5" y="0.5" width="27" height="27" rx="13.5" stroke="#C49E78"/>
              <rect x="6" y="9" width="16" height="10" rx="2.5" stroke="#C49E78" strokeWidth="1" fill="none"/>
              <path d="M12 11.5L17 14L12 16.5V11.5Z" stroke="#C49E78" strokeWidth="0.8" strokeLinejoin="round" fill="none"/>
            </svg>
          </a>
        </div>

        {/* Phone — "CALL" in gold, number in muted white — matches Figma */}
        <a href="tel:9196269148" className={styles.callLink}>
          <span className={styles.callWord}>Call</span>
          <span className={styles.callNumber}> 919-626-9148</span>
        </a>
      </div>
    </div>
  );
}
