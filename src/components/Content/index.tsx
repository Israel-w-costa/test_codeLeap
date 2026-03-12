import styles from './styles.module.css';

type ContainerProps = {
  children: React.ReactNode;
};

export default function Content({ children }: ContainerProps) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
