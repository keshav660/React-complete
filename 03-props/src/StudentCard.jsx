function StudentCard( { name, age, role } ) {
  return (
    <div className="card">
      <h2>{name}</h2>

      <p>
        <strong>Age:</strong> {age}
      </p>

      <p>
        <strong>Role:</strong> {role}
      </p>
    </div>
  );
}

export default StudentCard;