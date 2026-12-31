
import Link from 'next/link';
import { connection } from 'next/server';
import { Suspense } from 'react';
import WorkCard from '../components/WorkCard';
import { worksData } from '../data/work';
import styles from './page.module.css';

function getRandomWorks() {
  const shuffledWorks = [...worksData];

  for (let index = shuffledWorks.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledWorks[index], shuffledWorks[randomIndex]] = [
      shuffledWorks[randomIndex],
      shuffledWorks[index],
    ];
  }

  return shuffledWorks.slice(0, 2);
}

async function FeaturedWorks() {
  await connection();
  const featuredWorks = getRandomWorks();

  return (
    <div className={styles.home__grid}>
      {featuredWorks.map((work) => (
        <WorkCard
          key={work.slug}
          work={work}
          index={worksData.findIndex((item) => item.slug === work.slug)}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <section className={styles.home__hero}>
        <span className={styles.home__eyebrow}>PORTFOLIO // WEB DEVELOPMENT</span>
        <h1 className={styles.home__title}>Welcome to My Portfolio</h1>
        <p className={styles.home__intro}>
          HAL東京で、エンジニアとWeb開発を学んでいる竹内悠斗です。<br />
          見やすいサイトや面白いサイトを作ることを心掛けて日々学んで個人開発しています。<br />
          このポートフォリオでは、授業内で作ったものを多く掲載しています。
        </p>
        <Link href="/about" className={styles.home__profileLink}>
          プロフィールを見る <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section className={styles.home__works}>
        <header className={styles.home__sectionHeader}>
          <span className={styles.home__sectionLabel}>SELECTED PROJECTS</span>
          <h2 className={styles.home__sectionTitle}>ピックアップ制作物</h2>
        </header>
        <Suspense
          fallback={
            <div className={styles.home__grid} role="status" aria-label="作品を選択中">
              <div className={styles.home__loadingCard} />
              <div className={styles.home__loadingCard} />
            </div>
          }
        >
          <FeaturedWorks />
        </Suspense>
        <div className={styles.home__worksLinkArea}>
          <Link href="/works" className={styles.home__worksLink}>
            制作物一覧・絞り込みへ <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
