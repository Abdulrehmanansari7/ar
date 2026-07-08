import React from "react";

const Page2 = ({ setPage, formData, setFormData }) => {
  return (
    <div className="page">
      <h1>Education</h1>
      <input
        placeholder="Qualification:"
        value={formData.education.qualification}
        type="text"
        onChange={(event) => {
          setFormData({
            ...formData,
            education: {
              ...formData.education,
              qualification: event.target.value,
            },
          });
        }}
      />
      <input
        placeholder="Institution:"
        value={formData.education.institution}
        type="text"
        onChange={(event) => {
          setFormData({
            ...formData,
            education: {
              ...formData.education,
              institution: event.target.value,
            },
          });
        }}
      />
      <div className="flex gap-x-10 text-lg">
        <div>
        From
        <input type="month" value={formData.education.durationStart} className="w-30 ml-1 px-2"
        onChange={(event) => {
          setFormData({
            ...formData,
            education: {
              ...formData.education,
              durationStart: event.target.value,
            },
          });
        }}
        />
        </div>
        <div>
        To
        <input type="month" value={formData.education.durationEnd} className="w-30 ml-1 px-2"
        onChange={(event) => {
          setFormData({
            ...formData,
            education: {
              ...formData.education,
              durationEnd: event.target.value,
            },
          });
        }}
        />
        </div>
      </div>
      <div className="flex gap-x-40">
      <button onClick={() => setPage(1)}>Back</button>
      <button onClick={() => setPage(3)}>Next</button>
      </div>
    </div>
  );
};

export default Page2;
