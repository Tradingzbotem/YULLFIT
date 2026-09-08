import styles from '../nowakoncepcja.module.css';
import { WORKOUT_INTRO } from '../exerciseContent';
import { WorkoutBadge } from './WorkoutBadge';

export function WorkoutIntro() {
  return (
    <section className={styles.intro} aria-labelledby="nk-intro-title">
      <div className={styles.introCard}>
        <div className={styles.introHead}>
          <h2 id="nk-intro-title" className={styles.introTitle}>
            {WORKOUT_INTRO.title}
          </h2>
          <WorkoutBadge label={WORKOUT_INTRO.periodLabel} />
        </div>
        <p className={styles.lead}>{WORKOUT_INTRO.why}</p>
        <p className={styles.introText}>{WORKOUT_INTRO.purpose}</p>
      </div>
    </section>
  );
}
