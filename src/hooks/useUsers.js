import useSWR from "swr";
import { useState, useCallback, useMemo } from "react";

// Fetcher function for SWR
const fetcher = (url) => fetch(url).then((res) => res.json());

export const useUsers = () => {
  const [localUsers, setLocalUsers] = useState([]);

  const {
    data: apiUsers,
    error,
    isLoading,
    mutate,
  } = useSWR("https://jsonplaceholder.typicode.com/users", fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
  });

  const allUsers = useMemo(() => {
    return [...(apiUsers || []), ...localUsers];
  }, [apiUsers, localUsers]);

  const addUser = useCallback(async (userData) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          method: "POST",
          body: JSON.stringify(userData),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        const userWithId = {
          ...userData,
          id: Date.now(),
        };
        setLocalUsers((prev) => [...prev, userWithId]);
        return userWithId;
      }
      throw new Error("Failed to add user");
    } catch (error) {
      console.error("Error adding user:", error);
      throw error;
    }
  }, []);

  const getUserById = useCallback(
    (id) => {
      return allUsers.find((user) => user.id === parseInt(id));
    },
    [allUsers]
  );

  return {
    users: allUsers,
    isLoading,
    error,
    addUser,
    getUserById,
    mutate,
  };
};
