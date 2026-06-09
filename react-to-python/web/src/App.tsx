import React, { useState } from "react";

type ChatData = {
  question: string;
  answer: string;
};

function App() {
  const [input, setInput] = useState<string>("");
  const [chatData, setChatData] = useState<ChatData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.trim()) {
      alert("質問を入力してください。");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("http://localhost:8000/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: input }),
      });

      if (!res.ok) {
        throw new Error(`サーバーエラー: ${res.status}`);
      }

      const data = await res.json();
      setChatData({ question: data.question, answer: data.answer });
      setInput(""); 

    } catch (err) {
      console.error(err);
      setErrorMsg("通信に失敗しました。バックエンドサーバーが起動しているか確認してください。");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", fontFamily: "sans-serif" }}>
      <h2>GPT-4o 質問アプリ</h2>
      
      <form onSubmit={onSubmit} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="GPTに聞きたいことを入力..."
          style={{ flex: 1, padding: "8px" }}
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "送信中..." : "質問する"}
        </button>
      </form>

      {errorMsg && <div style={{ color: "red", marginBottom: "20px" }}>{errorMsg}</div>}

      {chatData && (
        <div style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "5px" }}>
          <div style={{ marginBottom: "15px" }}>
            <strong>Q. {chatData.question}</strong>
          </div>
          <hr />
          <div style={{ marginTop: "15px", whiteSpace: "pre-wrap" }}>
            <strong>A.</strong><br />
            {chatData.answer}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;