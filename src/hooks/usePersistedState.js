import { useState, useEffect } from "react";
import { getItem, setItem } from "../utils/localStorage";

export default function usePersistedState(key, initialValue) {
  const [state, setState] = useState(() => {
    const item = getItem(key);
    return item || initialValue;
  });

  useEffect(() => {
    setItem(key, state);
  }, [key, state]);

  return [state, setState];
}
