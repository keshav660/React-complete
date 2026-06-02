import "./App.css";
import JobCard from "./components/JobCard";

function App() {
  return (
    <>
      <h1>Job Board</h1>

      <div className="container">
        <JobCard
          logo="https://th.bing.com/th/id/OIP.3Hp8iRmblKVcbBgTSDXfRAHaE8?w=276&h=184&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3"
          company="Airbnb"
          role="Junior UI/UX Designer"
          type="Contract"
          mode="Remote"
          salary="$100/hr"
          location="Delhi, India"
        />

        <JobCard
          logo="https://tse1.mm.bing.net/th/id/OIP.-HIrpRMx0kqqSEVJxOFMsgHaEB?rs=1&pid=ImgDetMain&o=7&rm=3"
          company="Apple"
          role="Graphic Designer"
          type="Full Time"
          mode="Remote"
          salary="$120k"
          location="Delhi"
        />

        <JobCard
        logo ="https://tse3.mm.bing.net/th/id/OIP.Kg2FF2wpIK_HLyo8Q56ycAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"
          company="Google"
          role="Frontend Developer"
          type="Full Time"
          mode="Remote"
          salary="$120k"
          location="Bangalore, India"
        />

        <JobCard
        logo = "https://th.bing.com/th/id/OIP.ihabIiVh1TA5oaTAcI6BEQHaE8?w=259&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3"
          company="Microsoft"
          role="React Developer"
          type="Internship"
          mode="Hybrid"
          salary="$50k"
          location="Hyderabad, India"
        />

        <JobCard
          company="Netflix"
          role="UI Engineer"
          type="Full Time"
          mode="Remote"
          salary="$140k"
          location="Mumbai, India"
        />
      </div>
    </>
  );
}

export default App;
