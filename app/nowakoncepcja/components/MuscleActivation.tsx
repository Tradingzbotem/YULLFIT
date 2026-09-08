import Image from 'next/image';
import styles from '../nowakoncepcja.module.css';
import { ACTIVATION_COPY, MUSCLE_ACTIVATION } from '../exerciseContent';

export function MuscleActivation() {
  return (
    <section className={styles.block} aria-labelledby="nk-activation-title">
      <div className={styles.introCard}>
        <p className={styles.blockEyebrow}>{ACTIVATION_COPY.eyebrow}</p>
        <h2 id="nk-activation-title" className={styles.introTitle}>
          {ACTIVATION_COPY.title}
        </h2>
        <p className={styles.lead}>{ACTIVATION_COPY.text}</p>
        <div className={styles.moveList}>
          {MUSCLE_ACTIVATION.map((item) => (
            <article key={item.id} className={styles.move}>
              <div className={styles.movePhoto}>
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="140px"
                  className={styles.photoContain}
                />
              </div>
              <div className={styles.moveCopy}>
                <h3 className={styles.moveTitle}>{item.title}</h3>
                <p className={styles.moveWhy}>{item.why}</p>
                <p className={styles.moveHow}>{item.how}</p>
                <ul className={styles.ruleList}>
                  {item.rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
