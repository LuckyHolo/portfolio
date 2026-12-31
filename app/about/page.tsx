import { aboutData } from '../../data/about';
import styles from './about.module.css';

export default function AboutPage() {
  return (
    <div>
      {/* ページタイトル */}
      <section className={styles.about__header}>
        <span className={styles.about__subLabel}>PROFILE &amp; BACKGROUND</span>
        <h1 className={styles.about__title}>01 / ABOUT ME</h1>
      </section>

      {/* 01: 自己紹介 */}
      <section className={styles.about__row}>
        <div className={styles.about__sideNum}>01</div>
        <div className={styles.about__content}>
          <h2 className={styles.about__name}>
            {aboutData.name}{' '}
            <span className={styles.about__enName}>/ {aboutData.enName}</span>
          </h2>
          <p className={styles.about__bio}>{aboutData.bio}</p>
        </div>
      </section>

      {/* 02: スキル・使用技術 */}
      <section className={`${styles.about__row} ${styles.about__rowLast}`}>
        <div className={styles.about__sideNum}>02</div>
        <div className={styles.about__content}>
          <h3 className={styles.about__sectionTitle}>CAPABILITIES &amp; TECH STACK</h3>
          <div className={styles.about__skillGrid}>
            {aboutData.skills.map((skill) => (
              <div key={skill.category} className={styles.about__skillBox}>
                <h4>{skill.category}</h4>
                <p>{skill.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
