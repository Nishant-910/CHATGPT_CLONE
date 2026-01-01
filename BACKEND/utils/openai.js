const getOllamaResponse = async (message) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "llama3",
      prompt: message,
      stream: false
    })
  };

  try {
    const response = await fetch("http://localhost:11434/api/generate", options);
    const data = await response.json();
    return data.response; // 🧠 Ollama returns .response directly
  } catch (err) {
    console.log(err);
  }
};

export default getOllamaResponse;
