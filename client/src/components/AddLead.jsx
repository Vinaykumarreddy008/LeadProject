// import { useState } from "react";
// import { useAddLeadMutation } from "../services/leadsApi";

// export default function AddLead() {
//   const [addLead] = useAddLeadMutation();

//   const [form, setForm] = useState({
//     fullName: "",
//     PhnNumber: "",
//     email: "",
//     course: "",
//     programme: "",
//     modeOfTraining: ""
//   });

//   const change = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const submit = () => {
//     addLead({
//       ...form,
//       PhnNumber: Number(form.PhnNumber),
//       enquiryTimeStamp: new Date()
//     });

//     setForm({
//       fullName: "",
//       PhnNumber: "",
//       email: "",
//       course: "",
//       programme: "",
//       modeOfTraining: ""
//     });
//   };

//   return (
//     <div className="card">
//       <h3>Add Lead</h3>

//       <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={change} />
//       <input name="PhnNumber" placeholder="Phone Number" value={form.PhnNumber} onChange={change} />
//       <input name="email" placeholder="Email" value={form.email} onChange={change} />
//       <input name="course" placeholder="Course" value={form.course} onChange={change} />
//       <input name="programme" placeholder="Programme" value={form.programme} onChange={change} />
//       <input name="modeOfTraining" placeholder="Mode of Training" value={form.modeOfTraining} onChange={change} />

//       <button onClick={submit}>Add Lead</button>
//     </div>
//   );
// }



// import { useState } from "react";
// import { useAddLeadMutation } from "../services/leadsApi";

// export default function AddLead() {
//   const [addLead] = useAddLeadMutation();

//   const [form, setForm] = useState({
//     fullName: "",
//     PhnNumber: "",
//     email: "",
//     course: "",
//     programme: "",
//     modeOfTraining: ""
//   });

//   const change = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const submit = () => {
//     // HARD VALIDATION (MANDATORY)
//     if (!form.PhnNumber || isNaN(form.PhnNumber)) {
//       alert("Valid phone number is required");
//       return;
//     }

//     addLead({
//       ...form,
//       PhnNumber: Number(form.PhnNumber),
//       enquiryTimeStamp: new Date()
//     });

//     setForm({
//       fullName: "",
//       PhnNumber: "",
//       email: "",
//       course: "",
//       programme: "",
//       modeOfTraining: ""
//     });
//   };

//   return (
//     <div className="card">
//       <h3>Add Lead</h3>

//       <input
//         name="fullName"
//         placeholder="Full Name"
//         value={form.fullName}
//         onChange={change}
//       />

//       <input
//         name="PhnNumber"
//         placeholder="Phone Number"
//         value={form.PhnNumber}
//         onChange={change}
//       />

//       <input
//         name="email"
//         placeholder="Email"
//         value={form.email}
//         onChange={change}
//       />

//       <input
//         name="course"
//         placeholder="Course"
//         value={form.course}
//         onChange={change}
//       />

//       <input
//         name="programme"
//         placeholder="Programme"
//         value={form.programme}
//         onChange={change}
//       />

//       <input
//         name="modeOfTraining"
//         placeholder="Mode of Training"
//         value={form.modeOfTraining}
//         onChange={change}
//       />

//       <button onClick={submit}>Add Lead</button>
//     </div>
//   );
// }

import { useState } from "react";
import { useAddLeadMutation } from "../services/leadsApi";

export default function AddLead() {
  const [addLead] = useAddLeadMutation();

  const [form, setForm] = useState({
    fullName: "",
    PhnNumber: "",
    email: "",
    course: "",
    programme: "",
    modeOfTraining: ""
  });

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    if (!form.PhnNumber) return alert("Phone required");

    addLead({
      ...form,
      PhnNumber: Number(form.PhnNumber),
      enquiryTimeStamp: new Date()
    });

    setForm({
      fullName: "",
      PhnNumber: "",
      email: "",
      course: "",
      programme: "",
      modeOfTraining: ""
    });
  };

  return (
    <div className="card animate">
      <h2>Add Lead</h2>
      {Object.keys(form).map((k) => (
        <input
          key={k}
          name={k}
          placeholder={k}
          value={form[k]}
          onChange={change}
        />
      ))}
      <button onClick={submit}>Save Lead</button>
    </div>
  );
}

