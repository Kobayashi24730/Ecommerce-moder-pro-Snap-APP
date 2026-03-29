import { useState } from "react";
import useAddClient from "../../hooks/usefetchAddClient";
import "../../styles/cardLoginRegister.css";

export default function layoutLoginRegister() {
  const { mutate } = useAddClient();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    nome: "",
    senha: "",
    email: "",
    cargo: "usuario",
    aceitou: false
  });

  function handleChange(e) {
    const { type, name, value, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  }

  function handleSubmit() {
    if (!form.email || !form.senha) {
      alert("Preencha todos os campos!!");
      return;
    }

    if (!isLogin && !form.aceitou) {
      alert("Voce precisa aceitar os termos!!");
      return;
    }

    if (isLogin) {
      console.log("Login: ", form);
    } else {

      mutate(
        {
          nome: form.nome,
          senha: form.senha,
          email: form.email,
          cargo: form.cargo
        },
        {
          onSuccess: () => {
            alert("Conta criada com sucesso!");
          },
          onError: () => {
            alert("Erro ao criar conta!");
          }
        }
      );
    }
  }

  return (
    <main className="login-container">
      <div className="login-form">
        <h2>{isLogin ? "Login" : "Registro"}</h2>

        {!isLogin && (
          <input type="nome" name="nome" value="form.nome" onChange={handleChange} />
        )}

        <input type="email" name="email" value={form.email} onChange={handleChange} />
        <input type="senha" name="senha" value={form.senha} onChange={handleChange} />

        {!isLogin && (
          <label className="checkbox">
            <input type="checkbox" name="checkbox" checked={form.aceitou} />
            Li e aceito os termos.
          </label>
        )}

        <button onClick={handleSubmit} >{isLogin ? "Entrar" : "Registrar"}</button>

        <p className="switch">
          {isLogin ? "Ainda nao tem conta?" : "Ja tem conta"}
          <span onClick={() => setIsLogin(!isLogin)}>{isLogin ? "Crie uma agora" : "Fazer login"}</span>
        </p>
      </div>
    </main>
  );
}
