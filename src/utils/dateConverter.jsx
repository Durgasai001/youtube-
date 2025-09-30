import { useState, useEffect } from "react";
import { formatDistanceToNow, parseISO } from "date-fns";

const useTimeAgo = (timestamp) => {
  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    if (!timestamp) {
      setTimeAgo("Unknown time");
      return;
    }
    const date = parseISO(timestamp);
    setTimeAgo(formatDistanceToNow(date, { addSuffix: true }));
  }, [timestamp]);

  return timeAgo;
};

export default useTimeAgo;
