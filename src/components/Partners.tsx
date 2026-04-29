import styles from "./Partners.module.css";

const partners = [
  {
    id: "deer-designer",
    name: "Deer Designer",
    title: "Managing Partner",
    image: "/images/attorney-deer-designer.jpg",
    grayscale: true,
  },
  {
    id: "amanda-knight",
    name: "Amanda C. Knight",
    title: "Partner",
    image: "/images/attorney-amanda-knight.jpg",
    grayscale: true,
  },
  {
    id: "autumn-osbourne",
    name: "Autumn D. Osbourne",
    title: "Partner",
    image: "/images/attorney-autumn-osbourne.jpg",
  },
];

export default function Partners() {
  return (
    <section className={styles.section} id="partners">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <p className={styles.label}>Our Attorneys</p>
          <h2 className={styles.heading}>Meet Our Partners</h2>
          <p className={styles.subtitle}>
            Get to know the experienced leaders guiding our firm with strength, strategy, and a
            commitment to exceptional client service.
          </p>
        </div>

        {/* Partner Cards */}
        <div className={styles.grid}>
          {partners.map((partner) => (
            <div key={partner.id} className={styles.card}>
              <div 
                className={`${styles.cardBg} ${partner.grayscale ? styles.grayscale : ''}`}
                style={{ backgroundImage: `url('${partner.image}')` }}
              />
              <div className={styles.cardPhoto}>
                <div className={styles.photoOverlay} />
                <div className={styles.cardInfo}>
                  <h3 className={styles.cardName}>{partner.name}</h3>
                  <p className={styles.cardTitle}>{partner.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a href="#" className={styles.ctaBtn}>
          Meet All Attorneys
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#16191F" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </section>
  );
}
