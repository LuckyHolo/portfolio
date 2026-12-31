'use client';

import { useState } from 'react';
import { worksData } from '../../data/work';
import WorkCard from '../../components/WorkCard';
import styles from './works.module.css';

export default function WorksPage() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const categories = ['ALL', 'Next.js', 'Python', 'Webデザイン', 'ECサイト'];

  const filteredWorks =
    selectedCategory === 'ALL'
      ? worksData
      : worksData.filter((w) => w.category === selectedCategory);

  return (
    <div>
      {/* ページタイトル */}
      <section className={styles.works__header}>
        <span className={styles.works__subLabel}>ARCHIVE &amp; PROJECTS</span>
        <h1 className={styles.works__title}>02 / SELECTED WORKS</h1>
      </section>

      {/* カテゴリー絞り込みバー（Client Component） */}
      <div className={styles.works__filterBar}>
        <span className={styles.works__filterLabel}>FILTER BY CATEGORY :</span>
        <div className={styles.works__buttons}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`${styles.works__filterBtn} ${
                selectedCategory === cat ? styles.works__filterBtnActive : ''
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 作品カード一覧 */}
      <div className={styles.works__gridArea}>
        <div className={styles.works__grid}>
          {filteredWorks.map((work, index) => (
            <WorkCard key={work.slug} work={work} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
