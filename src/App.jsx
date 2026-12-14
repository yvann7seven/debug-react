import React, { useEffect, useState } from "react";

function CountBadge({ value }) {
  return <p className="badge">Valeur reçue par CountBadge : {String(value)}</p>;
}

function CountSummary({ count, multiplier }) {
  const [total, setTotal] = useState(count * multiplier);

  useEffect(() => {
    setTotal(count * multiplier);
  }, [count, multiplier]);

  return (
    <p className="summary">
      Résumé : {count} × {multiplier} = <strong>{total}</strong>
    </p>
  );
}

function ActivityLog({ events, onAdd }) {
  return (
    <section className="log">
      <div className="section-heading">
        <h2>Journal d’activité</h2>
        <button onClick={onAdd}>Ajouter une entrée</button>
      </div>
      {events.length === 0 ? (
        <p className="muted">Aucune entrée pour le moment.</p>
      ) : (
        <ul>
          {events.map((event, index) => (
            <li key={`${event}-${index}`}>{event}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(2);
  const [events, setEvents] = useState([]);

  function addEvent() {
    setEvents((currentEvents) => [
      ...currentEvents,
      `Entrée ${currentEvents.length + 1}`,
    ]);
  }

  return (
    <main className="page">
      <header>
        <p className="eyebrow">Atelier de débogage</p>
        <h1>Compteur React</h1>
        <p className="intro">
          Inspectez les props et l’état avec React Developer Tools, puis
          reproduisez les trois comportements inattendus.
        </p>
      </header>

      <section className="card">
        <p className="count">
          Compteur : <strong>{count}</strong>
        </p>
        <div className="controls">
          <button onClick={() => setCount((current) => current + 1)}>
            Incrémenter
          </button>
          <button
            className="secondary"
            onClick={() => setMultiplier((current) => current + 1)}
          >
            Augmenter le multiplicateur ({multiplier})
          </button>
        </div>
        <CountBadge value={count} />
        <CountSummary count={count} multiplier={multiplier} />
      </section>

      <ActivityLog events={events} onAdd={addEvent} />
    </main>
  );
}
