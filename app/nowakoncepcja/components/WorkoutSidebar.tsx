import styles from '../nowakoncepcja.module.css';
import { WORKOUT_PLAN } from '../exerciseContent';
import { WorkoutBadge } from './WorkoutBadge';

export function WorkoutSidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sideCard}>
        <div className={styles.sideHead}>
          <div>
            <h2 className={styles.sideTitle}>Plan sesji</h2>
            <p className={styles.sideSub}>Rozgrzewka, aktywacja i praca właściwa</p>
          </div>
          <WorkoutBadge />
        </div>
        <ul className={styles.plan}>
          {WORKOUT_PLAN.map((item) => {
            if (item.kind === 'section') {
              return (
                <li key={item.id} className={styles.planSection}>
                  {item.label}
                </li>
              );
            }
            if (item.kind === 'subsection') {
              return (
                <li key={item.id} className={styles.planSub}>
                  {item.label}
                </li>
              );
            }
            return (
              <li
                key={item.id}
                className={`${styles.planItem}${item.active ? ` ${styles.planItemActive}` : ''}`}
              >
                <span className={styles.planLabel}>{item.label}</span>
                {item.meta ? <span className={styles.planMeta}>{item.meta}</span> : null}
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
