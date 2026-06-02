const JobCard = ({
  logo,
  company,
  role,
  type,
  mode,
  salary,
  location,
}) => {
  return (
    <div className="card">

      <div className="top">
        <img src={logo} alt={company} />

        <span>5 days ago</span>
      </div>

      <h3>{company}</h3>

      <h2>{role}</h2>

      <div className="tags">
        <span>{type}</span>
        <span>{mode}</span>
      </div>

      <div className="bottom">
        <div>
          <h3>{salary}</h3>
          <p>{location}</p>
        </div>

        <button>Apply Now</button>
      </div>

    </div>
  )
}

export default JobCard