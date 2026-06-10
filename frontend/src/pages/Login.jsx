import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function validate() {
    if (!email.trim()) {
      setMessage("Por favor, informe seu email");
      return false;
    }
    if (!password.trim()) {
      setMessage("Por favor, informe sua senha");
      return false;
    }
    return true;
  }

  async function handleLogin(e) {
    e.preventDefault();

    if (!validate()) return;

    try {
      const response = await api.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      setMessage("Login realizado 😎");
      navigate("/");

    } catch (error) {
      console.log(error);
      setMessage("Erro no login");
    }
  }

  return (
    <div className="bg-black min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-zinc-900 p-10 rounded-xl w-[400px]"
      >
        <h1 className="text-white text-3xl mb-8 font-bold">
          Login
        </h1>

        {message && (
          <p className="text-red-400 mb-4 text-sm">{message}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-4 rounded bg-zinc-800 text-white"
        />

        <button className="w-full bg-red-600 p-4 rounded font-bold">
          Entrar
        </button>

      </form>
    </div>
  );
}