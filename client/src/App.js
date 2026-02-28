import { useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import ResumeUpload from "./components/ResumeUpload";
import Loader from "./components/Loader";
import ScoreResult from "./components/ScoreResult";
import { analyzeResume } from "./services/api";

function App() {
  const [screen, setScreen] = useState("home");
  const [resumeFile, setResumeFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleAnalyze(file) {
    setResumeFile(file);
    setIsLoading(true);

    try {
      const data = await analyzeResume(file); // call API service
      setResult(data);                        // store response
      setScreen("result");                    // move to result screen
    } catch (error) {
      console.error(error);
      alert("Something went wrong while analyzing resume");
    } finally {
      setIsLoading(false);                    // stop loader
    }
  }

  return (
    <div>
      <Header />

      {screen === "home" && (
        <Home onStart={() => setScreen("upload")} />
      )}

      {screen === "upload" && !isLoading && (
        <ResumeUpload onAnalyze={handleAnalyze} />
      )}

      {isLoading && <Loader />}

      {screen === "result" && result && (
        <ScoreResult
          result={result}
          onRestart={() => {
            setScreen("home");
            setResult(null);
            setResumeFile(null);
          }}
        />
      )}
    </div>
  );
}

export default App;