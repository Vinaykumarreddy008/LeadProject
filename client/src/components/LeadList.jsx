// // import { useGetAllLeadsQuery, useDeleteLeadMutation } from "../services/leadsApi";
// // import Feedback from "./Feedback";

// // export default function LeadList() {
// //   const { data = [], isLoading } = useGetAllLeadsQuery();
// //   const [deleteLead] = useDeleteLeadMutation();

// //   if (isLoading) return <p>Loading...</p>;

// //   return (
// //     <div className="lead-item">
// //       {data.map(l => (
// //         <div key={l._id} className="card">
// //           <b>{l.fullName}</b>
// //           <p>{l.PhnNumber}</p>
// //           <p>{l.email}</p>
// //           <p>{l.course} | {l.programme}</p>

// //           <Feedback PhnNumber={l.PhnNumber} />

// //           <button onClick={() => deleteLead(l.PhnNumber)}>
// //             Delete
// //           </button>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }


// // import {
// //   useGetAllLeadsQuery,
// //   useDeleteLeadMutation
// // } from "../services/leadsApi";
// // import Feedback from "./Feedback";

// // export default function LeadList() {
// //   const { data = [], isLoading } = useGetAllLeadsQuery();
// //   const [deleteLead] = useDeleteLeadMutation();

// //   if (isLoading) return <p>Loading...</p>;

// //   return (
// //     <div>
// //       {data.map((l) => {
// //         const hasPhone =
// //           l.PhnNumber !== undefined &&
// //           l.PhnNumber !== null &&
// //           !isNaN(l.PhnNumber);

// //         return (
// //           <div key={l._id} className="card lead-item">
// //             <b>{l.fullName || "No Name"}</b>

// //             <p>
// //               📞{" "}
// //               {hasPhone ? (
// //                 l.PhnNumber
// //               ) : (
// //                 <span style={{ color: "red" }}>
// //                   Phone number missing
// //                 </span>
// //               )}
// //             </p>

// //             <p>{l.email}</p>
// //             <p>
// //               {l.course} | {l.programme}
// //             </p>

// //             <Feedback PhnNumber={hasPhone ? l.PhnNumber : null} />

// //             <button
// //               disabled={!hasPhone}
// //               onClick={() => {
// //                 if (!hasPhone) return;
// //                 deleteLead(l.PhnNumber);
// //               }}
// //             >
// //               Delete
// //             </button>
// //           </div>
// //         );
// //       })}
// //     </div>
// //   );
// // }

// import {
//   useGetAllLeadsQuery,
//   useDeleteLeadMutation
// } from "../services/leadsApi";
// import Feedback from "./Feedback";
// import EditLead from "./EditLead";

// export default function LeadList() {
//   const { data = [], isLoading } = useGetAllLeadsQuery();
//   const [deleteLead] = useDeleteLeadMutation();

//   if (isLoading) return <p>Loading...</p>;

//   return (
//     <div>
//       {data.map((l) => (
//         <div key={l._id} className="card animate">
//           <h3>{l.fullName}</h3>
//           <p>📞 {l.PhnNumber}</p>
//           <p>📧 {l.email}</p>
//           <p>{l.course} | {l.programme}</p>

//           <div className="actions">
//             <EditLead lead={l} />
//             <Feedback PhnNumber={l.PhnNumber} />
//             <button className="danger" onClick={() => deleteLead(l.PhnNumber)}>
//               Delete
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }



import {
  useGetAllLeadsQuery,
  useDeleteLeadMutation
} from "../services/leadsApi";
import Feedback from "./Feedback";
import EditLead from "./EditLead";

export default function LeadList() {
  const { data = [], isLoading } = useGetAllLeadsQuery();
  const [deleteLead] = useDeleteLeadMutation();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      {data.map((l) => (
        <div key={l._id} className="card animate">
          <h3>{l.fullName || "No Name"}</h3>

          <p><b>📞</b> {l.PhnNumber}</p>
          <p><b>📧</b> {l.email}</p>
          <p><b>🎓</b> {l.course} | {l.programme}</p>

          {/* ---------- FEEDBACK HISTORY ---------- */}
          <div className="feedback-section">
            <h4>Feedback</h4>

            {Array.isArray(l.feedback) && l.feedback.length > 0 ? (
              <ul className="feedback-list">
                {l.feedback.map((f, index) => (
                  <li key={index} className="feedback-item">
                    <p className="feedback-text">{f.text}</p>
                    <span className="feedback-time">
                      {new Date(f.timeStamp).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-feedback">No feedback yet</p>
            )}
          </div>

          {/* ---------- ACTIONS ---------- */}
          <div className="actions">
            <EditLead lead={l} />
            <Feedback PhnNumber={l.PhnNumber} />
            <button
              className="danger"
              onClick={() => deleteLead(l.PhnNumber)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
