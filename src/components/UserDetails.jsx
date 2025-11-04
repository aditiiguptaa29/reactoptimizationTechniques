import React, { memo, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";

const UserInfoField = memo(({ label, value, className = "" }) => {
  if (!value) return null;

  return (
    <p className={`user-${className}`}>
      <strong>{label}:</strong> {value}
    </p>
  );
});

UserInfoField.displayName = "UserInfoField";

const UserAddress = memo(({ address }) => {
  const fullAddress = useMemo(() => {
    if (!address) return "";

    const parts = [
      address.street,
      address.suite,
      address.city,
      address.zipcode,
    ].filter(Boolean);
    return parts.join(", ");
  }, [address]);

  if (!address) return null;

  return (
    <div className="user-address">
      <strong>Address:</strong>
      <div className="address-details">
        {fullAddress}
        {address.geo && (
          <div className="geo-coordinates">
            <small>
              Coordinates: {address.geo.lat}, {address.geo.lng}
            </small>
          </div>
        )}
      </div>
    </div>
  );
});

UserAddress.displayName = "UserAddress";

const UserCompany = memo(({ company }) => {
  if (!company) return null;

  return (
    <div className="user-company">
      <strong>Company:</strong>
      <div className="company-details">
        <p>{company.name}</p>
        {company.catchPhrase && (
          <p className="company-catchphrase">"{company.catchPhrase}"</p>
        )}
        {company.bs && <p className="company-bs">{company.bs}</p>}
      </div>
    </div>
  );
});

UserCompany.displayName = "UserCompany";

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getUserById, isLoading } = useUsers();

  const user = useMemo(() => getUserById(id), [getUserById, id]);

  if (isLoading) {
    return (
      <div className="user-details-container">
        <div className="loading">Loading user details...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="user-details-container">
        <div className="user-not-found">
          <h2>User Not Found</h2>
          <p>The user with ID {id} could not be found.</p>
          <Link to="/" className="back-link">
            ← Back to Users
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="user-details-container">
      <div className="user-details-header">
        <button
          onClick={() => navigate(-1)}
          className="back-button"
          aria-label="Go back"
        >
          ← Back
        </button>
        <h2>User Details</h2>
      </div>

      <div className="user-details">
        <div className="user-basic-info">
          <UserInfoField label="Name" value={user.name} className="name" />
          <UserInfoField label="Email" value={user.email} className="email" />
          <UserInfoField
            label="Username"
            value={user.username}
            className="username"
          />
          <UserInfoField label="Phone" value={user.phone} className="phone" />

          {user.website && (
            <p className="user-website">
              <strong>Website:</strong>{" "}
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="website-link"
              >
                {user.website}
              </a>
            </p>
          )}
        </div>

        <div className="user-additional-info">
          <UserAddress address={user.address} />
          <UserCompany company={user.company} />
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
