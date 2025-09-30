import { useAuth } from "../AuthContext";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

async function deleteActivity(id, token) {
  const res = await fetch(
    `https://fitnesstrac-kr.herokuapp.com/api/activities/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await res.json();
}

export default function ActivityList({ activities }) {
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [error, setError] = useState(null);
  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>{activity.name}</li>
      ))}
    </ul>
  );

  async function handleDelete(id) {
    try {
      const result = await deleteActivity(id, token);
      if (result.error) {
        setError(result.error);
        queryClient.invalidateQueries("activities");
      }
    } catch (error) {
      setError("couldn't delete");
    }
  }

  return (
    <div>
      {error && <p className="error">{error}</p>}
      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>
            {activity.name}
            {token && (
              <button onClick={() => handleDelete(activity.id)}>Delete</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
