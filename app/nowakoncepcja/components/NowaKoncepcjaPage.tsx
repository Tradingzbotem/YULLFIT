import styles from '../nowakoncepcja.module.css';
import { EnduranceCard } from './EnduranceCard';
import { MuscleActivation } from './MuscleActivation';
import { UpcomingTabs } from './UpcomingTabs';
import { WorkoutHero } from './WorkoutHero';
import { WorkoutIntro } from './WorkoutIntro';

export function NowaKoncepcjaPage() {
  return (
    <div className={styles.shell}>
      <div className={styles.glow} aria-hidden>
        <div className={`${styles.glowOrb} ${styles.glowOrbA}`} />
        <div className={`${styles.glowOrb} ${styles.glowOrbB}`} />
      </div>
      <div className={styles.frame}>
        <div className={styles.mark}>
          <span className={styles.brand}>
            <span className={styles.brandDot} />
            YullFit
          </span>
          <span className={styles.proto}>Prototyp</span>
        </div>
        <div className={styles.stack}>
          <WorkoutHero />
          <WorkoutIntro />
          <EnduranceCard />
          <MuscleActivation />
          <UpcomingTabs />
        </div>
      </div>
    </div>
  );
}
