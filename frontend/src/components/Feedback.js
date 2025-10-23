import React, { useEffect, useState } from "react";
import { getFeedbacks } from "../api";

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    getFeedbacks().then(setFeedbacks);
  }, []);

  return (
    <div className="container mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4 text-indigo-600">Feedback</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {feedbacks.map((f) => (
          <div key={f.feedback_id} className="p-4 bg-white shadow-md rounded hover:shadow-lg transition">
            <p><span className="font-bold">Match ID:</span> {f.match_id}</p>
            <p><span className="font-bold">Rating:</span> {f.rating}</p>
            <p><span className="font-bold">Comment:</span> {f.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
