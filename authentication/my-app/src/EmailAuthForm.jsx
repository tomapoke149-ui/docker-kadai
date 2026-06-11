import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { fireAuth } from "./firebase";

export const EmailAuthForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoginMode, setIsLoginMode] = useState(true);

  const handleAuth = (e) => {
    e.preventDefault();
    if (isLoginMode) {
      signInWithEmailAndPassword(fireAuth, email, password)
        .then((res) => alert("ログイン成功: " + res.user.email))
        .catch((err) => alert("エラー: " + err.message));
    } else {
      createUserWithEmailAndPassword(fireAuth, email, password)
        .then((res) => alert("登録成功: " + res.user.email))
        .catch((err) => alert("エラー: " + err.message));
    }
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", width: "300px" }}>
      <h3>{isLoginMode ? "ログイン" : "新規登録"}</h3>
      <form onSubmit={handleAuth}>
        <div><label>メール:</label><br/><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div style={{ marginTop: "10px" }}><label>パスワード:</label><br/><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength="6" /></div>
        <button type="submit" style={{ marginTop: "15px" }}>{isLoginMode ? "ログイン" : "登録"}</button>
      </form>
      <hr />
      <button type="button" onClick={() => setIsLoginMode(!isLoginMode)}>{isLoginMode ? "新規登録はこちら" : "ログインはこちら"}</button>
      <div style={{ marginTop: "20px" }}><button type="button" onClick={() => signOut(fireAuth).then(() => alert("ログアウトしました"))}>ログアウト</button></div>
    </div>
  );
};
