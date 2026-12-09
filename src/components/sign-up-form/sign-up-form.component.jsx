import "./sign-up-form.styles.scss";
import FormInput from "../input-form/form-input.component";
import { useState } from "react";
import {
  createUserDocumentFromAuth,
  createUserAuthWithEmailAndPassword,
} from "../../utils/firebase";

const defultFormField = {
  displayName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const SignUpForm = () => {
  const [formField, setformField] = useState(defultFormField);
  const { displayName, email, password, confirmPassword } = formField;

  const resetFormField = ()=>{
    setformField(defultFormField)
  }

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setformField({ ...formField, [name]: value });
  };
  const submitHandler = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert("Palavra pass nao coinscide");
      return;
    }

    try {
      const { user } = await createUserAuthWithEmailAndPassword(
        email,
        password,
      );
      await createUserDocumentFromAuth(user, { displayName });
      resetFormField()
    } catch (err) {
      console.log("Erro ao criar usuario com email e password", err.message);
    }
  };
  return (
    <div className="sign-up-container">
      <h2>Nao tem um conta</h2>
      <p>Cria uma conta com email e palavra pass</p>
      <form onSubmit={submitHandler}>
        <FormInput
          requerid
          name="displayName"
          label="displayName"
          value={displayName}
          type="text"
          onChange={onChangeHandler}
        />
        <FormInput
          requerid
          name="email"
          label="email"
          value={email}
          type="email"
          onChange={onChangeHandler}
        />
        <FormInput
          requerid
          name="password"
          label="password"
          value={password}
          type="password"
          onChange={onChangeHandler}
        />
        <FormInput
          requerid
          name="confirmPassword"
          label="confirmPassword"
          value={confirmPassword}
          type="password"
          onChange={onChangeHandler}
        />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
};

export default SignUpForm;
