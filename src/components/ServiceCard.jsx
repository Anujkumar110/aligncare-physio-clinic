import { Check } from 'lucide-react';

export default function ServiceCard({ service, detailed = false }) {
  const Icon = service.icon;

  return (
    <article className="card">
      <div className="icon-box">
        <Icon size={23} />
      </div>
      <h3>{service.title}</h3>
      <p>{detailed ? service.fullDesc : service.shortDesc}</p>

      {detailed && service.highlights && (
        <ul className="card-highlights">
          {service.highlights.map((item) => (
            <li key={item}>
              <Check size={15} color="#0f766e" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
