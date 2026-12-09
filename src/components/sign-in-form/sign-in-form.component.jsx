import "./sign-in-form.styles.scss";
import FormInput from "../input-form/form-input.component";
import { useState, useContext } from "react";
import {
  signInWithGooglePopup,
  signInAuthUserWithEmailandPassword,
} from "../../utils/firebase";
import { UserContext } from "../../context/user-context.component";

const SignInForm = () => {
  const { currentUser, setCurrentUser } = useContext(UserContext);

  const formFieldDefault = {
    email: "",
    password: "",
  };

  const [formField, setformField] = useState(formFieldDefault);
  const { email, password } = formField;

  const resetFormField = () => {
    setformField(formFieldDefault);
  };
  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setformField({ ...formField, [name]: value });
  };

  const HandlerSubmit = async (event) => {
    event.preventDefault();
    if (!email || !password) return;

    try {
      await signInAuthUserWithEmailandPassword(email, password);
      resetFormField();
    } catch (err) {
      switch (err.code) {
        case "auth/invalid-credential":
          alert("incorrect password for email");
          break;
        case "auth/user-not-found":
          alert("o user associated with this email");
          break;
        default:
          console.log(err);
      }
    }
  };

  const googleSign = async () => {
    await signInWithGooglePopup();
  };

  return (
    <div className="sign-up-container">
      <h2>Ja tem uma Conta</h2>
      <span>Entra com o seu email e palavra passe</span>
      <form onSubmit={HandlerSubmit}>
        <FormInput
          type="email"
          name="email"
          value={email}
          label="email"
          required
          onChange={onChangeHandler}
        />
        <FormInput
          type="password"
          name="password"
          value={password}
          label="password"
          required
          onChange={onChangeHandler}
        />
        <div className="buttons-container">
          <button type="submit">Entrar</button>
          <button onClick={googleSign} type="button">
            Entrar com o Google
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;
