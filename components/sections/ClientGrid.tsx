import { CLIENTS } from '@/lib/data/clients';

/** A static wall of every client logo, for pages where a slider hides too much. */
export default function ClientGrid({ limit }: { limit?: number }) {
  const clients = limit ? CLIENTS.slice(0, limit) : CLIENTS;
  return (
    <ul className="ja-client-grid">
      {clients.map((client) => (
        <li key={client.name} className="wow fadeInUp">
          <img src={client.logo} alt={client.name} loading="lazy" />
        </li>
      ))}
    </ul>
  );
}
