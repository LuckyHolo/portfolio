import Link from 'next/link';
import type { Work } from '../data/work';
import styles from './WorkCard.module.css';

type Props = {
  work: Work;
  index?: number;
};

export default function WorkCard({ work, index }: Props) {
  const num = index !== undefined ? String(index + 1).padStart(2, '0') : '01';

  return (
    <article className={styles.card__wrapper}>
      <div>
        <div className={styles.card__meta}>
          <span className={styles.card__num}>{num} /</span>
          <span className={styles.card__category}>{work.category}</span>
        </div>
        <h3 className={styles.card__title}>{work.title}</h3>
        <p className={styles.card__summary}>{work.summary}</p>
      </div>

      <div className={styles.card__bottom}>
        <div className={styles.card__techs}>
          {work.techs.map((tech) => (
            <span key={tech} className={styles.card__tag}>
              [{tech}]
            </span>
          ))}
        </div>
        <Link href={`/works/${work.slug}`} className={styles.card__link}>
          VIEW WORK →
        </Link>
      </div>
    </article>
  );
}
