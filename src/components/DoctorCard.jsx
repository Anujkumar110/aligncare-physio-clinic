export default function DoctorCard({ doctor, detailed = false }) {
  return (
    <article className="card doctor-card">
      <img src={doctor.image} alt={doctor.name} className="doctor-image" loading="lazy" />
      <div className="doctor-body">
        <h3>{doctor.name}</h3>
        <div className="doctor-role">{doctor.role}</div>
        <div className="doctor-meta">
          <span>{doctor.qualification}</span>
          <span>{doctor.experience}</span>
        </div>
        {detailed && <p>{doctor.specialty}</p>}
      </div>
    </article>
  );
}
