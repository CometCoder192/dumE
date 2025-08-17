import "./App.css";
import Header from "./components/Header";
//import RoboticArm from "./components/RoboticArm";
import RobotModel from "./components/RobotModel";
import Panel from "./components/Panel";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main">
        <section className="model" style={{border: "1px solid black"}}>
          <RobotModel />
        </section>
        <aside className="panel">
          <Panel />
        </aside>
      </main>
    </div>
  );
}

export default App;
