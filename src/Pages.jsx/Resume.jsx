import React from "react";

const Resume = ({setPage, formData}) => {
  return (
    <>
    <div className="min-h-160 min-w-150 bg-white">
        <div className="flex flex-col bg-blue-950 py-5 gap-y-5 text-white items-center">
            <h1 className="text-3xl">{formData.personal.name}</h1>
            <div className="flex text-2xl gap-x-10">
                <h2>{formData.personal.phone}</h2>
                <h2>{formData.personal.email}</h2>
            </div>
        </div>
        <div className="text-blue-950 pt-5 ps-2">
            <h1 className="text-3xl font-semibold">Education : </h1>
            <hr className=""/>
            <h2 className="pt-4 text-2xl">Qualification : {formData.education.qualification}</h2>
            <h2 className="text-2xl max-w-130 pt-4">Institution Name : {formData.education.institution}</h2>
            <div className="flex gap-x-10 text-xl py-4">
                <h3>From : {formData.education.durationStart}</h3>
                <h3>To : {formData.education.durationEnd}</h3>
            </div>
            <hr/>
        </div>
        <div className="text-blue-950 pt-2 ps-2">
            <h1 className="text-3xl font-semibold">Experience : </h1>
            <hr className=""/>
            <h2 className="pt-4 max-w-120 text-2xl">Company : {formData.experience.company}</h2>
            <h2 className="text-2xl pt-4">Position : {formData.experience.position}</h2>
            <div className="text-md max-w-120 pt-4">
                {formData.experience.jobDescription}
            </div>
            <div className="flex gap-x-10 text-xl py-4">
                <h3>From : {formData.experience.durationS}</h3>
                <h3>To : {formData.experience.durationE}</h3>
            </div>
        </div>
    </div>
    <div className="flex justify-between mx-10">
    <button className="downloadBtn" onClick={() => setPage(1)}>edit</button>
    <button className="downloadBtn" onClick={() => window.print()}>Download</button>
    </div>
    </>
  )    
};

export default Resume;
