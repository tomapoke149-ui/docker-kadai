import React, { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { fireAuth } from "./firebase";
import { EmailAuthForm } from "./EmailAuthForm";

const App = () => {
  const [loginUser, setLoginUser] = useState(fireAuth.currentUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(fireAuth, (user) => setLoginUser(user));
    return () => unsubscribe();
  }, []);

  return (
    <div style={{ margin: "20px" }}>
      <h2>Firebase メール認証</h2>
      <EmailAuthForm />
      {loginUser ? <p style={{ color: "blue", marginTop: "20px" }}>ログイン中: {loginUser.email}</p> : <p style={{ color: "red", marginTop: "20px" }}>ログアウト状態です</p>}
    </div>
  );
};

export default App;
