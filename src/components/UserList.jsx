import React, { useState, useMemo, useCallback, memo } from "react";
import { Link } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import SearchBox from "./SearchBox";
import Pagination from "./Pagination";

const UserCard = memo(({ user }) => (
  <Link
    to={`/users/${user.id}`}
    style={{ textDecoration: "none", color: "inherit" }}
  >
    <div className="user-card" style={{ cursor: "pointer" }}>
      <h3 className="user-name">{user.name}</h3>
      <p className="user-email">{user.email}</p>
      <p className="user-username">@{user.username}</p>
    </div>
  </Link>
));

UserCard.displayName = "UserCard";

const UserList = () => {
  const { users, isLoading, error } = useUsers();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Show 6 users per page

  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;

    const searchLower = searchTerm.toLowerCase();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower) ||
        user.username.toLowerCase().includes(searchLower)
    );
  }, [users, searchTerm]);

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredUsers.slice(startIndex, endIndex);
  }, [filteredUsers, currentPage, itemsPerPage]);

  // Reset to first page when search changes
  const handleSearchChange = useCallback((term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  }, []);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  if (isLoading) {
    return (
      <div className="user-list-container">
        <div className="loading">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-list-container">
        <div className="error">Error loading users: {error.message}</div>
      </div>
    );
  }

  return (
    <div className="user-list-container">
      <div className="user-list-header">
        <h2>Users ({filteredUsers.length})</h2>
        <SearchBox
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          placeholder="Search by name, email, or username..."
        />
      </div>

      <div className="user-list">
        {paginatedUsers.length === 0 ? (
          <div className="no-users">
            {searchTerm ? "No users match your search." : "No users found."}
          </div>
        ) : (
          paginatedUsers.map((user) => <UserCard key={user.id} user={user} />)
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={filteredUsers.length}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default UserList;
