import "./index.css";
import { useEffect, useState } from "react";

const API = "http://localhost:8080/api/topics";

export default function App() {
  const [topics, setTopics] = useState([]);
  const [topicId, setTopicId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setTopics(data));
  }, []);

  function openTopic(id) {
    setTopicId(id);
    setAnswers({});
    setResult(null);
    fetch(`${API}/${id}/questions`)
      .then((res) => res.json())
      .then((data) => setQuestions(data));
  }

  function submit() {
    fetch(`${API}/${topicId}/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answers),
    })
      .then((res) => res.json())
      .then((data) => setResult(data));
  }

  return (
    <div>
      <h1>Aptitude Practice</h1>

      {topics.filter((t) => t.name).map((t) => (
        <button key={t.id} onClick={() => openTopic(t.id)}>{t.name}</button>
      ))}

      {questions.map((q) => (
        <div key={q.id}>
          <h3>{q.text}</h3>
          {["A", "B", "C", "D"].map((letter) => (
            <label key={letter} style={{ display: "block" }}>
              <input
                type="radio"
                name={"q" + q.id}
                checked={answers[q.id] === letter}
                onChange={() => setAnswers({ ...answers, [q.id]: letter })}
              />
              {q["option" + letter]}
            </label>
          ))}
        </div>
      ))}

      {questions.length > 0 && <button onClick={submit}>Submit</button>}

      {result && <h2>Score: {result.score} / {result.total}</h2>}
    </div>
  );
}