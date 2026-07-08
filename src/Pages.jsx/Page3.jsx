import React from "react";

const Page3 = ({ setPage, formData, setFormData }) => {
  return (
    <div className="page">
      <h1>Experience</h1>
      <input
        placeholder="Company:"
        value={formData.experience.company}
        type="text"
        onChange={(e) =>
          setFormData({
            ...formData,
            experience: { ...formData.experience, company: e.target.value },
          })
        }
      />
      <input
        placeholder="Position:"
        value={formData.experience.position}
        type="text"
        onChange={(e) =>
          setFormData({
            ...formData,
            experience: { ...formData.experience, position: e.target.value },
          })
        }
      />
      <textarea
        placeholder="Job Description:" maxLength={120}
        value={formData.experience.jobDescription}
        className="w-87 h-30 border-2 text-lg border-solid border-white rounded-2xl scrollbar-none p-2 resize-none outline-white"
        onChange={(e) =>
          setFormData({
            ...formData,
            experience: { ...formData.experience, jobDescription: e.target.value },
          })
        }
      />
      <div className="flex gap-x-8 text-xl">
        <div>
          From
          <input 
          className="w-30 ml-1"
          type="month" 
          value={formData.experience.durationS}
            onChange={(e) =>
          setFormData({
            ...formData,
            experience: { ...formData.experience, durationS: e.target.value },
          })} 
          />
        </div>
        <div className="text-lg">
          To
          <input 
          className="w-30 ml-1"
          type="month"
          value={formData.experience.durationE}
          onChange={(e) =>
          setFormData({
            ...formData,
            experience: { ...formData.experience, durationE: e.target.value },
          })}
          />
        </div>
      </div>
      <div className="flex gap-x-30">
      <button onClick={() => setPage(2)}>Back</button>
      <button onClick={() => setPage(4)}>Submit</button>
      </div>
    </div>
  );
};

export default Page3;
