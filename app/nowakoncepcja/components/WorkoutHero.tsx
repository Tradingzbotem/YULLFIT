import styles from '../nowakoncepcja.module.css';

export function WorkoutHero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroMeta}>
        <h1 className={styles.heroRole}>Trening personalny</h1>
        <p className={styles.heroTag}>Małe kroki. Wielkie zmiany.</p>
      </div>
    </header>
  );
}
