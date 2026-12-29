"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import type { ModuleCard } from "@/lib/content";

export default function ModuleInteraction({ module }: { module: ModuleCard }) {
  const [scenarioChoice, setScenarioChoice] = useState<number | null>(null);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const scenario = module.scenarios[0];
  const question = module.questions[0];
  const markComplete = async () => {
    setSaved(true);
    await fetch(`/api/modules/${module.slug}/complete`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ score: quizChoice === question.answer ? 100 : 0 }) });
  };
  return <section id="practice" className="scenario"><div className="kicker" style={{ color:"var(--green)" }}>Practice / decision point</div><h3>{scenario.title}</h3><p><strong>Context:</strong> {scenario.context}</p><p>{scenario.prompt}</p><div className="choice-list">{scenario.choices.map((choice, index) => <label className="choice" key={choice}><input type="radio" name="scenario" checked={scenarioChoice === index} onChange={() => setScenarioChoice(index)} /> <span>{choice}</span></label>)}</div>{scenarioChoice !== null && <div className={`alert ${scenarioChoice === 2 || scenarioChoice === 1 ? "success" : ""}`}>{scenario.explanation}</div>}<div style={{ height:22 }} /><div className="kicker" style={{ color:"var(--green)" }}>Knowledge check</div><h3>{question.prompt}</h3><div className="choice-list">{question.choices.map((choice, index) => <label className="choice" key={choice}><input type="radio" name="quiz" checked={quizChoice === index} onChange={() => setQuizChoice(index)} /> <span>{choice}</span></label>)}</div>{quizChoice !== null && <div className={`alert ${quizChoice === question.answer ? "success" : ""}`}>{quizChoice === question.answer ? <><CheckCircle2 size={15} style={{ verticalAlign:"middle" }} /> Correct. </> : "Not quite. "}{question.explanation}</div>}<div style={{ display:"flex", justifyContent:"space-between", gap:12, alignItems:"center", marginTop:20, flexWrap:"wrap" }}>{saved ? <span style={{ color:"var(--green)" }}><CheckCircle2 size={15} style={{ verticalAlign:"middle" }} /> Module saved to your route.</span> : <span style={{ color:"#aab5aa", fontSize:12 }}>Your score is private to your participant record.</span>}<button className="btn btn-accent" onClick={markComplete} disabled={quizChoice === null}>{saved ? <><RotateCcw size={15} /> Save again</> : <>Complete module <CheckCircle2 size={15} /></>}</button></div></section>;
}
