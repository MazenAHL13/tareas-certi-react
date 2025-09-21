function EventCard({ name }) {
    return (
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        {name}
      </div>
    );
  }
  
  
  export default function EventList({ events }) {
    return (
      <div>
        {events.map((event, idx) => (
          <EventCard key={idx} name={event} />
        ))}
      </div>
    );
  }