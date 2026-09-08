'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from '../nowakoncepcja.module.css';
import { EXERCISE_TITLE, PHASE_DURATION_MS, TRX_SQUAT_PHASES, type PhaseId } from '../exerciseContent';

export function ExerciseLoopPreview({
  phaseId,
  phaseIndex,
}: {
  phaseId: PhaseId;
  phaseIndex: number;
}) {
  const phase = TRX_SQUAT_PHASES[phaseIndex] ?? TRX_SQUAT_PHASES[0];

  return (
    <section className={styles.preview} aria-labelledby="nk-exercise-title">
      <div className={styles.stage}>
        <div className={styles.stageWash} aria-hidden />
        <div className={styles.stageTop}>
          <h2 id="nk-exercise-title" className={styles.stageTitle}>
            {EXERCISE_TITLE}
          </h2>
        </div>

        <div className={styles.visual}>
          {TRX_SQUAT_PHASES.map((item, index) => {
            const active = item.id === phaseId;
            return (
              <motion.div
                key={item.id}
                className={styles.photoWrap}
                initial={false}
                animate={{
                  opacity: active ? 1 : 0,
                  scale: active ? 1.045 : 1,
                }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden={!active}
              >
                <Image
                  src={item.imageSrc}
                  alt={active ? item.imageAlt : ''}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 860px) 94vw, 680px"
                  className={styles.photo}
                />
              </motion.div>
            );
          })}
        </div>

        <div className={styles.carousel}>
          {TRX_SQUAT_PHASES.map((item, index) => {
            const active = item.id === phaseId;
            return (
              <motion.p
                key={item.id}
                className={`${styles.phaseCard}${active ? ` ${styles.phaseCardActive}` : ''}`}
                animate={{ scale: active ? 1.04 : 1, opacity: active ? 1 : 0.55 }}
                transition={{ duration: 0.28 }}
              >
                <span className={styles.phaseIndex}>0{index + 1}</span>
                <span className={styles.phaseCardTitle}>{item.title}</span>
              </motion.p>
            );
          })}
        </div>

        <div className={styles.progress} aria-hidden>
          <motion.div
            key={phase.id}
            className={styles.progressBar}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: PHASE_DURATION_MS / 1000, ease: 'linear' }}
          />
        </div>
      </div>
    </section>
  );
}
