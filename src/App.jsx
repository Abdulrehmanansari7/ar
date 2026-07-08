import React, { useState } from "react";
import Page1 from "./Pages.jsx/Page1.jsx";
import Page2 from "./Pages.jsx/Page2.jsx";
import Page3 from "./Pages.jsx/Page3.jsx";
import Resume from "./Pages.jsx/Resume.jsx"

const App = () => {
  const [page,setPage] = useState(1);
  const [formData,setFormData] = useState({
    personal : {
      name : "",
      phone : "",
      email : ""
    },
    education : {
      qualification : "",
      institution : "",
      durationStart : "",
      durationEnd : ""
    },
    experience : {
      company : "",
      position : "",
      jobDescription : "",
      durationS : "",
      durationE : ""
    }
  })
console.log(formData.experience);
  return (
    <>
    {page === 1 &&(
      <Page1 setPage={setPage} formData={formData} setFormData={setFormData}/>
    )}
    {page === 2 &&(
      <Page2 setPage={setPage} formData={formData} setFormData={setFormData}/>
    )}
    {page === 3 &&(
      <Page3 setPage={setPage} formData={formData} setFormData={setFormData}/>
    )}
    {page === 4 &&(
      <Resume setPage={setPage} formData={formData}/>
    )}
    </>
  )
};

export default App;
