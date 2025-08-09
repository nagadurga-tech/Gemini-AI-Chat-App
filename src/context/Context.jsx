import { createContext, useState } from 'react';
import runChat from '../config/gemini';

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
    setResultData("");
    setRecentPrompt("");
  };

  const onSent = async (prompt) => {
    const activePrompt = prompt || input;
    if (!activePrompt.trim()) return;

    setResultData("");
    setLoading(true);
    setShowResult(true);

    if (!prevPrompts.includes(activePrompt)) {
      setPrevPrompts((prev) => [...prev, activePrompt]);
    }
    setRecentPrompt(activePrompt);

    const response = await runChat(activePrompt);

    let formattedResponse = response.replace(/\*\*(.*?)\*\*/g, "<br><b>$1</b><br>");
    formattedResponse = formattedResponse.replace(/\*/g, "<br>");

    const words = formattedResponse.split(" ");
    words.forEach((word, i) => delayPara(i, word + " "));

    setLoading(false);
    setInput("");
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat
  };

  return <Context.Provider value={contextValue}>{props.children}</Context.Provider>;
};

export default ContextProvider;
