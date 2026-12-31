import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { worksData } from '../../../data/work';
import styles from './slug.module.css';

export function generateStaticParams() {
  return worksData.map((work) => ({
    slug: work.slug,
  }));
}

async function WorkDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = worksData.find((w) => w.slug === slug);

  if (!work) {
    notFound();
  }

  return (
    <div>
      {/* 上部戻るバー */}
      <div className={styles.detail__topBar}>
        <Link href="/works" className={styles.detail__backLink}>
          ← BACK TO WORKS
        </Link>
      </div>

      {/* タイトル・使用技術セクション */}
      <section className={styles.detail__header}>
        <span className={styles.detail__category}>{work.category}</span>
        <h1 className={styles.detail__title}>{work.title}</h1>
        <div className={styles.detail__techs}>
          {work.techs.map((tech) => (
            <span key={tech} className={styles.detail__tag}>
              [{tech}]
            </span>
          ))}
        </div>
      </section>

      <div className={styles.detail__image}>
        <Image
          src={work.image}
          alt={`${work.title}の画面`}
          fill
          sizes="(max-width: 1120px) 100vw, 1120px"
          preload
        />
      </div>

      {/* 01: 概要 */}
      <section className={styles.detail__row}>
        <div className={styles.detail__sideNum}>01</div>
        <div className={styles.detail__content}>
          <h3>OVERVIEW // 作品の概要</h3>
          <p>{work.description}</p>
        </div>
      </section>

      {/* 02: 工夫した点 */}
      <section className={`${styles.detail__row} ${styles.detail__rowLast}`}>
        <div className={styles.detail__sideNum}>02</div>
        <div className={styles.detail__content}>
          <h3>KEY POINTS // 工夫した点・担当役割</h3>
          <p>{work.points}</p>
        </div>
      </section>
    </div>
  );
}

export default function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading work...</div>}>
      <WorkDetailContent params={params} />
    </Suspense>
  );
}
