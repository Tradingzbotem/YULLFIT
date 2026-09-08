import styles from '../nowakoncepcja.module.css';
import { WORKOUT_BADGE } from '../exerciseContent';

export function WorkoutBadge({ label = WORKOUT_BADGE }: { label?: string }) {
  return <span className={styles.badge}>{label}</span>;
}
