import Image from 'next/image';
import styles from '../nowakoncepcja.module.css';
import { ENDURANCE } from '../exerciseContent';
import { WorkoutBadge } from './WorkoutBadge';

export function EnduranceCard() {
  return (
    <section className={styles.block} aria-labelledby="nk-endurance-title">
      <div className={styles.splitCard}>
        <div className={styles.splitCopy}>
          <div className={styles.introHead}>
            <div>
              <p className={styles.blockEyebrow}>Rozgrzewka wydolnościowa</p>
              <h2 id="nk-endurance-title" className={styles.introTitle}>
                {ENDURANCE.machine}
              </h2>
            </div>
            <WorkoutBadge label={ENDURANCE.meta} />
          </div>
          <p className={styles.lead}>{ENDURANCE.why}</p>
          <p className={styles.introText}>{ENDURANCE.how}</p>
          <ul className={styles.ruleList}>
            {ENDURANCE.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
        <figure className={styles.splitPhoto}>
          <Image
            src={ENDURANCE.imageSrc}
            alt={ENDURANCE.imageAlt}
            fill
            priority
            sizes="(max-width: 860px) 70vw, 280px"
            className={styles.photoContain}
          />
        </figure>
      </div>
    </section>
  );
}
