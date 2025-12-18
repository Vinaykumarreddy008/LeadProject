import { useState } from "react";
import { useUpdateLeadMutation } from "../services/leadsApi";

export default function EditLead({ lead }) {
  const [editMode, setEditMode] = useState(false);
  const [updateLead] = useUpdateLeadMutation();

  const [form, setForm] = useState({
    fullName: lead.fullName || "",
    email: lead.email || "",
    course: lead.course || "",
    programme: lead.programme || "",
    modeOfTraining: lead.modeOfTraining || ""
  });

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = () => {
    updateLead({
      PhnNumber: lead.PhnNumber,
      data: form
    });
    setEditMode(false);
  };

  if (!editMode)
    return <button onClick={() => setEditMode(true)}>Edit</button>;

  return (
    <div className="edit-box">
      <input name="fullName" value={form.fullName} onChange={change} />
      <input name="email" value={form.email} onChange={change} />
      <input name="course" value={form.course} onChange={change} />
      <input name="programme" value={form.programme} onChange={change} />
      <input name="modeOfTraining" value={form.modeOfTraining} onChange={change} />
      <button onClick={save}>Save</button>
    </div>
  );
}
