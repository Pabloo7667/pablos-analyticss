import { useEffect, useState } from "react";

export default function useLiveData() {
  const [data, setData] = useState({});

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:4001");

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      setData(msg);
    };

    return () => ws.close();
  }, []);

  return data;
}
