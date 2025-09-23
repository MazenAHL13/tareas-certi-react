import { useAttendance } from "../assets/hooks/useAttendance";

export default function Attendance() {
  const { attendance, absence, increment, decrement, reset, percentage } =
    useAttendance();

  return (
    <div style={{ padding: 16, border: "1px solid #ddd" }}>
      <p><strong>Asistencia</strong></p>
      <p>Asistencias: {attendance}</p>
      <p>Inasistencias: {absence}</p>
      <p>Porcentaje: {percentage.toFixed(1)}%</p>
      <button onClick={increment}>Asistencia +</button>{" "}
      <button onClick={decrement}>Inasistencia +</button>{" "}
      <button onClick={reset}>Reset</button>
    </div>
  );
}
