import Content from "../../components/Content";
import { DefaultButton } from "../../components/DefaultButton";
import { DefaultInput } from "../../components/DefaultInput";
import styles from "./styles.module.css";

export function Signup() {
  return (
    <>
      <Content>
        <div className={styles.SignupContext}>
          <h1>welcome to codeLeap network</h1>
          <DefaultInput
            type="text"
            name="userName"
            text="Please enter your username"
            placrholder="Israel costa "
          />
          <DefaultButton backgroundColor="rgb(105, 105, 239) " color="white">
            Entrar
          </DefaultButton>
        </div>
      </Content>
    </>
  );
}
