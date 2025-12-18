// import { useState } from "react";
// import { useAddFeedbackMutation } from "../services/leadsApi";

// export default function Feedback({ PhnNumber }) {
//   const [text, setText] = useState("");
//   const [addFeedback] = useAddFeedbackMutation();

//   const submit = () => {
//     if (!text) return;
//     addFeedback({ PhnNumber, text });
//     setText("");
//   };

//   return (
//     <div className="feedback">

//       <input
//         placeholder="Feedback"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//       <button onClick={submit}>Add</button>
//     </div>
//   );
// }
import { useState } from "react";
import { useAddFeedbackMutation } from "../services/leadsApi";

export default function Feedback({ PhnNumber }) {
  const [text, setText] = useState("");
  const [addFeedback] = useAddFeedbackMutation();

  const submit = () => {
    if (!text) return;
    addFeedback({ PhnNumber, text });
    setText("");
  };

  return (
    <div className="feedback">
      <input
        placeholder="Feedback"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={submit}>Add</button>
    </div>
  );
}

