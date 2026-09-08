import styles from '../nowakoncepcja.module.css';
import { UPCOMING_TABS } from '../exerciseContent';

export function UpcomingTabs() {
  return (
    <section className={styles.tabsBlock} aria-labelledby="nk-tabs-title">
      <div className={styles.tabsCard}>
        <div className={styles.tabsHead}>
          <h2 id="nk-tabs-title" className={styles.introTitle}>
            Ćwiczenia docelowe
          </h2>
          <p className={styles.tabsHint}>Osobne zakładki — w następnym kroku</p>
        </div>
        <div className={styles.tabs} role="tablist" aria-disabled="true">
          {UPCOMING_TABS.map((tab, index) => (
            <button key={tab.id} type="button" className={styles.tab} disabled>
              <span className={styles.tabIndex}>{index + 1}</span>
              <span className={styles.tabLabel}>{tab.label}</span>
              <span className={styles.tabMeta}>{tab.meta}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
