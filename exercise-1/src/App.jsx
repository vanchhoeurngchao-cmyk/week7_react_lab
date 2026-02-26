import Header from "../src/components/Header.jsx"
import Score from "../src/components/Score.jsx"
import {HTML_RESULTS, JAVA_RESULTS, PYTHON_RESULTS, ENGLISH_RESULTS} from "../src/data.js";

function App() {
  return (
    <>
      <Header batchName="Batch 2026"/>
      <main className="scores-container">
        <Score courseName="HTML" courseResults={HTML_RESULTS}/>
        <Score courseName="JAVA" courseResults={JAVA_RESULTS}/>
        <Score courseName="PYTHON" courseResults={PYTHON_RESULTS}/>
        <Score courseName="ENGLISH" courseResults={ENGLISH_RESULTS}/>
      </main>
    </>
  );
}

export default App;