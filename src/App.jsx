import React, { Suspense } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const UserList = React.lazy(() => import("./components/UserList"));
const UserDetails = React.lazy(() => import("./components/UserDetails"));
const UserForm = React.lazy(() => import("./components/UserForm"));

const LoadingSpinner = () => (
  <div className="loading-spinner">
    <div className="spinner"></div>
    <p>Loading...</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>User Dashboard</h1>
        </header>
        <main className="app-main">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route
                path="/"
                element={
                  <div className="dashboard">
                    <UserForm />
                    <UserList />
                  </div>
                }
              />
              <Route path="/users/:id" element={<UserDetails />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </Router>
  );
}

export default App;
