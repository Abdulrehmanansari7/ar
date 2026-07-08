import React from "react";

const Page1 = ({ setPage, formData, setFormData }) => {
  return (
    <div className="page">
      <h1>Personal Information</h1>
      <input
      value={formData.personal.name}
        placeholder="Name:"
        type="text"
        onChange={(e) =>
          setFormData({
            ...formData,
            personal: { ...formData.personal, name: e.target.value },
          })
        }
      />
      <input
        placeholder="Mobile No:"
        value={formData.personal.phone}
        type="tel"
        onChange={(e) => {
          setFormData({
            ...formData,
            personal: { ...formData.personal, phone: e.target.value },
          });
        }}
      />
      <input
        placeholder="Email:"
        value={formData.personal.email}
        type="email"
        onChange={(e) => {
          setFormData({
            ...formData,
            personal: { ...formData.personal, email: e.target.value },
          });
        }}
      />
      <button className="ml-100" onClick={() => setPage(2)}>Next</button>
    </div>
  );
};

export default Page1;
