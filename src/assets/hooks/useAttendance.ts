import { useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const A_KEY = "attendance";
const B_KEY = "absence";

export function useAttendance() {
  const [attendance, setAttendance] = useState(0);
  const [absence, setAbsence] = useState(0);

  // cargar
  useEffect(() => {
    (async () => {
      const a = await AsyncStorage.getItem(A_KEY);
      const b = await AsyncStorage.getItem(B_KEY);
      if (a !== null) setAttendance(Number(a));
      if (b !== null) setAbsence(Number(b));
    })();
  }, []);

  // guardar
  useEffect(() => {
    AsyncStorage.setItem(A_KEY, String(attendance));
    AsyncStorage.setItem(B_KEY, String(absence));
  }, [attendance, absence]);

  const increment = () => setAttendance(attendance + 1);
  const decrement = () => setAbsence(absence + 1);
  const reset = () => {
    setAttendance(0);
    setAbsence(0);
  };

  const percentage = useMemo(() => {
    const total = attendance + absence;
    return total === 0 ? 0 : (attendance / total) * 100;
  }, [attendance, absence]);

  return { attendance, absence, increment, decrement, reset, percentage };
}