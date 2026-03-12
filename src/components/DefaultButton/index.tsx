import styles from "./styles.module.css";

type DefaultButtonProps = {
  backgroundColor?: string;
  color?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function DefaultButton({
  backgroundColor,
  color,
  children,
  ...rest
}: DefaultButtonProps) {
  return (
    <>
      <div className={styles.buttonContent}>
        <button style={{ background: backgroundColor, color: color }} {...rest}>
          {children}
        </button>
      </div>
    </>
  );
}
