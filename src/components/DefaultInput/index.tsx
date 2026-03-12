import styles from "./styles.module.css";

type DefaultInputProps = {
  type: string;
  name: string;
  text: string;
  placrholder: string;
};

export function DefaultInput({
  type,
  name,
  text,
  placrholder,
}: DefaultInputProps) {
  return (
    <>
      <div className={styles.inputContent}>
        <label htmlFor={name}>{text}</label>
        <input type={type} id={name} placeholder={placrholder}></input>
      </div>
    </>
  );
}
