import "./App.css";
import StudentCard from "./StudentCard";

function App() {
  return (
    <>
      <h1>Student Directory</h1>

      <StudentCard
        name="Keshav Bhatt"
        age={20}
        role="React Learner"
      />

      <StudentCard
        name="Rahul Sharma"
        age={21}
        role="Frontend Developer"
      />

      <StudentCard
        name="Aman Verma"
        age={19}
        role="UI Designer"
      />
    </>
  );
}

export default App;