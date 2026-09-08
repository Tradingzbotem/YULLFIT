import styles from '../nowakoncepcja.module.css';
import { TRX_SQUAT_PHASES, type PhaseId } from '../exerciseContent';

export function ExerciseSteps({ activePhaseId }: { activePhaseId: PhaseId }) {
  return (
    <section className={styles.steps} aria-labelledby="nk-steps-title">
      <div className={styles.stepsCard}>
        <h2 id="nk-steps-title" className={styles.stepsTitle}>
          Instrukcja techniczna
        </h2>
        <div className={styles.stepsGrid}>
          {TRX_SQUAT_PHASES.map((phase, index) => {
            const active = phase.id === activePhaseId;
            return (
              <article
                key={phase.id}
                className={`${styles.step}${active ? ` ${styles.stepActive}` : ''}`}
                aria-current={active ? 'step' : undefined}
              >
                <span className={styles.stepNum}>{index + 1}</span>
                <h3 className={styles.stepHeading}>{phase.title}</h3>
                <ul className={styles.stepList}>
                  {phase.cues.map((cue) => (
                    <li key={cue}>{cue}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
