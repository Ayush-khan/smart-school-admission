// // import { useEffect, useState } from "react";
// // import { useParams, useNavigate, useLocation } from "react-router-dom";
// // import toast from "react-hot-toast";
// // import ClassLayout from "../layouts/ClassLayout";
// // import { getClasses, getInstructions } from "../services/applicationService";
// // import { getErrorMessage } from "../services/apiHelpers";
// // import { formatClassLabel } from "../utils/classLabel";

// // // ---------------------------------------------------------------------------
// // // The guide describes the response only as "JSON containing title, dates,
// // // documents, age criteria, installments, notes, etc." with no exact field
// // // names. This adapter maps whatever the backend actually sends into the shape
// // // this page already renders, trying a few likely key spellings and falling
// // // back to sane empty defaults so the page never crashes on an unexpected
// // // shape. Once you can see a real response payload, tighten this up to match
// // // it exactly (and delete the fallbacks you no longer need).
// // // ---------------------------------------------------------------------------
// // function normalizeInstructions(raw, classId) {
// //   const d = raw?.data ?? raw ?? {};
// //   const finalSections = d.final_sections ?? {};
// //   const contactDetails =
// //     finalSections.contact_details ??
// //     d.contact_details ??
// //     d.contact?.details ??
// //     "";
// //   const ageCriteria = Array.isArray(d.age_criteria)
// //     ? d.age_criteria
// //         .map((item) => item.description)
// //         .filter(Boolean)
// //         .join(" ")
// //     : (d.ageCriteria ?? d.age_criteria ?? "");
// //   const installments =
// //     d.feeStructure?.installments ??
// //     d.fee_structure?.installments ??
// //     d.installments ??
// //     [];
// //   return {
// //     instructionHtml:
// //       typeof d.instruction_html === "string" ? d.instruction_html.trim() : "",
// //     label: d.label ?? d.class_name ?? d.className ?? classId,
// //     academicYear:
// //       d.academic_yr ??
// //       d.academicYear ??
// //       d.academic_year ??
// //       d.academicYr ??
// //       d.year ??
// //       "",
// //     admissionTitle: d.admissionTitle ?? d.admission_title ?? d.title ?? "",
// //     subtitle: d.subtitle ?? "",
// //     procedureNote:
// //       d.procedureNote ??
// //       d.procedure_note ??
// //       d.procedure ??
// //       d.instructions?.map((item) => item.instruction) ??
// //       [],
// //     importantDates:
// //       d.importantDates ??
// //       d.dates ??
// //       (Array.isArray(d.important_dates)
// //         ? d.important_dates.map((item) => ({
// //             date: item.event_date,
// //             time: item.event_time,
// //             description: item.description,
// //           }))
// //         : []),
// //     requiredDocuments:
// //       d.requiredDocuments ??
// //       d.documents ??
// //       (Array.isArray(d.required_documents)
// //         ? d.required_documents.map((item) => ({
// //             title: item.document_title,
// //             description: item.description,
// //           }))
// //         : []),
// //     ageCriteria,
// //     feeStructure: {
// //       totalFee: Number(
// //         d.feeStructure?.totalFee ??
// //           d.fee_structure?.total_annual_fee ??
// //           d.total_fee ??
// //           0,
// //       ),
// //       installments: installments.flatMap((item) => {
// //         if (item.label || item.amount)
// //           return [
// //             { label: item.label, amount: Number(item.amount), note: item.note },
// //           ];
// //         return [
// //           {
// //             label: "First Installment",
// //             amount: Number(item.first_installment),
// //             note: item.payment_instructions,
// //           },
// //           {
// //             label: "Second Installment",
// //             amount: Number(item.second_installment),
// //             note: item.payment_instructions,
// //           },
// //           {
// //             label: "Third Installment",
// //             amount: Number(item.third_installment),
// //             note: item.payment_instructions,
// //           },
// //         ].filter((installment) => installment.amount > 0);
// //       }),
// //     },
// //     importantNotes:
// //       d.importantNotes ??
// //       d.important_notes ??
// //       d.notes?.map((item) => ({ title: item.note_title, text: item.note })) ??
// //       [],
// //     contact: {
// //       emails: d.contact?.emails ?? d.contact_emails ?? [],
// //       phones: d.contact?.phones ?? d.contact_phones ?? [],
// //       hours: d.contact?.hours ?? d.contact_hours ?? "",
// //       heading:
// //         finalSections.contact_heading ??
// //         d.contact_heading ??
// //         d.contact?.heading ??
// //         "Contact Details",
// //       details: contactDetails,
// //       principal:
// //         d.contact?.principal ??
// //         d.principal ??
// //         finalSections.principal_name ??
// //         "",
// //       principalDesignation:
// //         d.contact?.principalDesignation ??
// //         d.principal_designation ??
// //         finalSections.principal_designation ??
// //         "Principal",
// //     },
// //     applicationButtonText:
// //       d.application_button_text ??
// //       d.applicationButtonText ??
// //       finalSections.application_button_text ??
// //       "Proceed to Application Form",
// //   };
// // }

// // function ClassInstructions() {
// //   const { classId } = useParams();
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const [classData, setClassData] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [notFound, setNotFound] = useState(false);

// //   useEffect(() => {
// //     let cancelled = false;
// //     async function load() {
// //       setLoading(true);
// //       setNotFound(false);
// //       try {
// //         let academicYr = location.state?.academicYr;
// //         let matchingClass = null;
// //         if (!academicYr) {
// //           const classesResult = await getClasses();
// //           const classes = classesResult.data ?? classesResult;
// //           matchingClass = Array.isArray(classes)
// //             ? classes.find(
// //                 (item) => String(item.id ?? item.class_id) === String(classId),
// //               )
// //             : null;
// //           academicYr =
// //             matchingClass?.academic_yr ??
// //             matchingClass?.academicYear ??
// //             matchingClass?.academic_year ??
// //             matchingClass?.academicYr ??
// //             "";
// //         }
// //         const raw = await getInstructions(classId, academicYr);
// //         const normalized = normalizeInstructions(raw, classId);

// //         if (normalized.instructionHtml) {
// //           if (!cancelled) setClassData(normalized);
// //           return;
// //         }

// //         if (!matchingClass) {
// //           const classesResult = await getClasses();
// //           const classes = classesResult.data ?? classesResult;
// //           matchingClass = Array.isArray(classes)
// //             ? classes.find(
// //                 (item) => String(item.id ?? item.class_id) === String(classId),
// //               )
// //             : null;
// //         }
// //         if (matchingClass) {
// //           normalized.label = formatClassLabel(matchingClass);
// //           normalized.academicYear =
// //             normalized.academicYear ||
// //             matchingClass.academic_yr ||
// //             matchingClass.academicYear ||
// //             matchingClass.academic_year ||
// //             matchingClass.academicYr ||
// //             academicYr ||
// //             "";
// //         }

// //         if (!cancelled) setClassData(normalized);
// //       } catch (err) {
// //         if (!cancelled) {
// //           if (err?.response?.status === 404) {
// //             setNotFound(true);
// //           } else {
// //             toast.error(
// //               getErrorMessage(err, "Could not load admission instructions."),
// //             );
// //           }
// //         }
// //       } finally {
// //         if (!cancelled) setLoading(false);
// //       }
// //     }
// //     load();
// //     return () => {
// //       cancelled = true;
// //     };
// //   }, [classId, location.state?.academicYr]);

// //   if (loading) {
// //     return (
// //       <ClassLayout>
// //         <p className="text-center text-slate-500 py-10">
// //           Loading instructions...
// //         </p>
// //       </ClassLayout>
// //     );
// //   }

// //   if (notFound || !classData) {
// //     return (
// //       <ClassLayout>
// //         <p className="text-center text-slate-600 py-10">
// //           Instructions are not available for the selected class.
// //         </p>
// //       </ClassLayout>
// //     );
// //   }
// //   if (classData.instructionHtml) {
// //     return (
// //       <ClassLayout>
// //         <div className="space-y-6">
// //           <iframe
// //             title="Admission instructions"
// //             sandbox=""
// //             srcDoc={`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:">${classData.instructionHtml}`}
// //             className="w-full h-[75vh] min-h-[400px] bg-white rounded-xl shadow-sm border-0"
// //           />
// //           <div className="text-center">
// //             <button
// //               type="button"
// //               onClick={() =>
// //                 navigate(`/class/${classId}/application/student`, {
// //                   state: {
// //                     classType: location.state?.classType,
// //                     existingForms: location.state?.existingForms,
// //                   },
// //                 })
// //               }
// //               className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light"
// //             >
// //               {classData.applicationButtonText}
// //             </button>
// //           </div>
// //         </div>
// //       </ClassLayout>
// //     );
// //   }
// //   return (
// //     <ClassLayout>
// //       <div className="space-y-6">
// //         <div className="bg-teal-600 text-white text-sm px-4 py-3 rounded-lg space-y-1">
// //           <p className="font-semibold">{classData.admissionTitle}</p>
// //           {classData.subtitle && (
// //             <p className="text-teal-50 text-xs">{classData.subtitle}</p>
// //           )}
// //         </div>

// //         <div className="bg-white rounded-xl shadow-sm p-6">
// //           <h2 className="font-bold text-slate-800 mb-3 underline text-center">
// //             Details, Instructions and Procedure for{" "}
// //             {classData.label.split(" (")[0]} Admissions
// //             {classData.academicYear ? ` ${classData.academicYear}` : ""}
// //           </h2>
// //           <ul className="list-disc list-outside pl-5 space-y-2 text-sm text-slate-700">
// //             {classData.procedureNote.map((point, i) => (
// //               <li key={i}>{point}</li>
// //             ))}
// //           </ul>
// //         </div>

// //         <div>
// //           <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-t-lg text-center">
// //             Important Dates & Deadlines
// //           </div>
// //           <div className="bg-white rounded-b-lg shadow-sm overflow-x-auto">
// //             <table className="w-full text-sm text-left">
// //               <thead>
// //                 <tr className="bg-slate-200 text-slate-700">
// //                   <th className="py-2 px-4">Date</th>
// //                   <th className="py-2 px-4">Time</th>
// //                   <th className="py-2 px-4">Description</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {classData.importantDates.map((item, i) => (
// //                   <tr
// //                     key={i}
// //                     className="border-b border-slate-100 last:border-0"
// //                   >
// //                     <td className="py-2 px-4 text-slate-700 font-medium">
// //                       {item.date}
// //                     </td>
// //                     <td className="py-2 px-4 text-slate-600">{item.time}</td>
// //                     <td className="py-2 px-4 text-slate-700">
// //                       {item.description}
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>

// //         <div>
// //           <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-t-lg">
// //             Documents Required to be Uploaded on the Online Portal
// //           </div>
// //           <div className="bg-white rounded-b-lg shadow-sm p-6 space-y-3">
// //             {classData.requiredDocuments.map((doc, i) => (
// //               <div key={i}>
// //                 <p className="text-sm font-semibold text-slate-800 underline">
// //                   {i + 1}. {doc.title}
// //                 </p>
// //                 <p className="text-xs text-slate-600 mt-0.5">
// //                   {doc.description}
// //                 </p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //         <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
// //           <p className="text-sm font-semibold text-indigo-900">Age Criteria</p>
// //           <p className="text-sm text-indigo-700">{classData.ageCriteria}</p>
// //         </div>

// //         <div className="bg-white rounded-xl shadow-sm p-6">
// //           <h3 className="font-bold text-slate-800 mb-3 underline">
// //             Fee Structure
// //           </h3>
// //           <p className="text-sm text-slate-700 mb-1">
// //             Total fee for the entire year —{" "}
// //             <span className="font-semibold">
// //               Rs. {classData.feeStructure.totalFee.toLocaleString()}/-
// //             </span>
// //           </p>
// //           <p className="text-sm text-slate-700 mb-4">
// //             This total fee can be paid in three installments, or in full as a{" "}
// //             <span className="font-semibold">
// //               one-time payment of Rs.{" "}
// //               {classData.feeStructure.totalFee.toLocaleString()}/-
// //             </span>{" "}
// //             during the admission itself.
// //           </p>
// //           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
// //             {classData.feeStructure.installments.map((inst, i) => {
// //               const colors = ["bg-orange-100", "bg-green-100", "bg-purple-100"];
// //               return (
// //                 <div key={i} className={`${colors[i % 3]} rounded-lg p-4`}>
// //                   <p className="text-xs font-bold text-slate-700 underline">
// //                     {inst.label}
// //                   </p>
// //                   <p className="text-lg font-bold text-slate-800 mt-1">
// //                     Rs. {inst.amount.toLocaleString()}/-
// //                   </p>
// //                   <p className="text-xs text-slate-600 mt-1">{inst.note}</p>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>

// //         <div>
// //           <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-3 rounded-t-lg">
// //             Important Considerations to be Noted:
// //           </div>
// //           <div className="bg-gradient-to-b from-indigo-50 to-white rounded-b-lg shadow-sm p-6">
// //             <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-200">
// //               <span className="bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded-md">
// //                 NOTE
// //               </span>
// //               <div>
// //                 <p className="text-sm font-bold text-slate-800">
// //                   Important Admission Notes
// //                 </p>
// //                 <p className="text-xs text-slate-500">
// //                   Read carefully — limited seats & final decisions by the school
// //                   management.
// //                 </p>
// //               </div>
// //             </div>
// //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //               {classData.importantNotes.map((note, i) => {
// //                 const colors = [
// //                   "#F87171",
// //                   "#FBBF24",
// //                   "#34D399",
// //                   "#60A5FA",
// //                   "#C084FC",
// //                   "#22D3EE",
// //                   "#F472B6",
// //                   "#A3E635",
// //                 ];
// //                 return (
// //                   <div key={i} className="flex gap-3">
// //                     <div
// //                       className="w-8 h-8 rounded-lg text-white text-sm font-bold flex items-center justify-center flex-shrink-0"
// //                       style={{ backgroundColor: colors[i % colors.length] }}
// //                     >
// //                       {i + 1}
// //                     </div>
// //                     <div>
// //                       <p className="text-sm font-semibold text-slate-800">
// //                         {note.title}
// //                       </p>
// //                       <p className="text-xs text-slate-600 mt-0.5">
// //                         {note.text}
// //                       </p>
// //                     </div>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </div>

// //         <div>
// //           <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-t-lg">
// //             {classData.contact.heading}
// //           </div>
// //           <div className="bg-white rounded-b-lg shadow-sm p-6 text-sm text-slate-700 space-y-1">
// //             {classData.contact.details ? (
// //               <p className="whitespace-pre-line">{classData.contact.details}</p>
// //             ) : (
// //               <>
// //                 {classData.contact.emails.length > 0 && (
// //                   <>
// //                     <p>In case of any query, please mail to:</p>
// //                     {classData.contact.emails.map((email) => (
// //                       <p key={email} className="text-blue-700">
// //                         {email}
// //                       </p>
// //                     ))}
// //                   </>
// //                 )}
// //                 {classData.contact.phones.length > 0 && (
// //                   <p className="pt-2">
// //                     Contact on: {classData.contact.phones.join(" / ")}
// //                   </p>
// //                 )}
// //                 {classData.contact.hours && <p>{classData.contact.hours}</p>}
// //               </>
// //             )}
// //             <p className="pt-3 font-semibold text-slate-800 text-center">
// //               {classData.contact.principal}
// //             </p>
// //             {/* {classData.contact.principalDesignation && (
// //               <p className="text-xs text-center text-slate-500 mb-4">
// //                 {classData.contact.principalDesignation}
// //               </p>
// //             )} */}
// //             {classData.contact.principalDesignation && (
// //               <p className="text-xs text-center text-slate-500 mb-4 whitespace-pre-line leading-relaxed">
// //                 {classData.contact.principalDesignation}
// //               </p>
// //             )}
// //             <div className="text-center">
// //               <button
// //                 onClick={() =>
// //                   navigate(`/class/${classId}/application/student`, {
// //                     state: {
// //                       classType: location.state?.classType,
// //                       existingForms: location.state?.existingForms,
// //                     },
// //                   })
// //                 }
// //                 className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light"
// //               >
// //                 → {classData.applicationButtonText}
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </ClassLayout>
// //   );
// // }

// // export default ClassInstructions;
// import { useEffect, useRef, useState } from "react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import toast from "react-hot-toast";
// import ClassLayout from "../layouts/ClassLayout";
// import { getClasses, getInstructions } from "../services/applicationService";
// import { getErrorMessage } from "../services/apiHelpers";
// import { formatClassLabel } from "../utils/classLabel";

// const DYNAMIC_HTML_STYLES = `
//   <style>
//     * { box-sizing: border-box; }
//     html, body {
//       margin: 0 !important;
//       padding: 0 !important;
//       background: #ffffff !important;
//       width: 100% !important;
//       overflow-x: hidden !important;
//     }
//     body {
//       max-width: 100% !important;
//       padding: clamp(16px, 3vw, 32px) !important;
//       font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif !important;
//       font-size: 14px !important;
//       line-height: 1.65 !important;
//       color: #334155 !important;
//     }
//     p {
//       margin: 0 0 10px !important;
//       white-space: pre-wrap !important;
//     }
//     p.blank {
//       min-height: 8px !important;
//       margin: 0 !important;
//     }
//     p.bullet {
//       position: relative;
//       padding-left: 22px !important;
//       margin-bottom: 8px !important;
//     }
//     a, a * {
//       color: #2563eb !important;
//       text-decoration: underline !important;
//       cursor: pointer !important;
//       word-break: break-word;
//     }
//     span[style*="background-color:yellow"],
//     span[style*="background-color: yellow"] {
//       background-color: #fef3c7 !important;
//       color: #92400e !important;
//       padding: 1px 6px !important;
//       border-radius: 4px !important;
//       text-decoration: none !important;
//     }
//     span[style*="background-color:#FFE599"],
//     span[style*="background-color: #FFE599"] {
//       background-color: #ffedd5 !important;
//       color: #9a3412 !important;
//       padding: 1px 5px !important;
//       border-radius: 4px !important;
//     }
//     table {
//       width: 100% !important;
//       border-collapse: collapse !important;
//       margin: 14px 0 !important;
//       font-size: 13px !important;
//       border: 1px solid #cbd5e1 !important;
//     }
//     th {
//       background: #0f766e !important;
//       color: #ffffff !important;
//       font-weight: 600 !important;
//       padding: 9px 12px !important;
//       border: 1px solid #0f766e !important;
//       text-align: left !important;
//     }
//     th p, th span {
//       color: #ffffff !important;
//       margin: 0 !important;
//     }
//     td {
//       padding: 8px 12px !important;
//       border: 1px solid #e2e8f0 !important;
//       color: #334155 !important;
//       vertical-align: top !important;
//     }
//     tbody tr:nth-child(even) {
//       background: #f8fafc !important;
//     }
//     @media (max-width: 640px) {
//       body { padding: 14px !important; font-size: 13px !important; }
//       table { display: block; overflow-x: auto; -webkit-overflow-scrolling: touch; }
//       th, td { padding: 7px 8px !important; }
//     }
//   </style>
// `;

// const IFRAME_BRIDGE_SCRIPT = `
//   <script>
//     (function () {
//       var URL_REGEX = /((?:https?:\\/\\/|www\\.)[^\\s<>"')]+|(?:[a-z0-9-]+\\.)+(?:edu\\.in|ac\\.in|gov\\.in|org\\.in|co\\.in|in|com|org|net)(?:\\/[^\\s<>"')]*)?)/gi;

//       function normalizeHref(raw) {
//         var val = String(raw || "").replace(/[.,;:!?]+$/, "").trim();
//         if (!val) return "";
//         if (/^mailto:/i.test(val)) return val;
//         if (/^https?:\\/\\//i.test(val)) return val;
//         return "https://" + val;
//       }

//       function linkifyTextNodes(root) {
//         if (!root || !document.createTreeWalker) return;
//         var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
//         var nodes = [];
//         var current;
//         while ((current = walker.nextNode())) {
//           var parent = current.parentElement;
//           if (!parent || parent.closest("a, script, style, textarea")) continue;
//           if (URL_REGEX.test(current.nodeValue || "")) {
//             nodes.push(current);
//           }
//           URL_REGEX.lastIndex = 0;
//         }

//         nodes.forEach(function (textNode) {
//           var text = textNode.nodeValue || "";
//           var frag = document.createDocumentFragment();
//           var lastIndex = 0;
//           var match;
//           URL_REGEX.lastIndex = 0;

//           while ((match = URL_REGEX.exec(text)) !== null) {
//             var matched = match[0];
//             var start = match.index;
//             if (start > lastIndex) {
//               frag.appendChild(document.createTextNode(text.slice(lastIndex, start)));
//             }
//             var clean = matched.replace(/[.,;:!?]+$/, "");
//             var trailing = matched.slice(clean.length);
//             var href = normalizeHref(clean);

//             if (href) {
//               var a = document.createElement("a");
//               a.href = href;
//               a.textContent = clean;
//               a.target = "_blank";
//               a.rel = "noopener noreferrer";
//               frag.appendChild(a);
//             } else {
//               frag.appendChild(document.createTextNode(clean));
//             }
//             if (trailing) {
//               frag.appendChild(document.createTextNode(trailing));
//             }
//             lastIndex = start + matched.length;
//           }

//           if (lastIndex < text.length) {
//             frag.appendChild(document.createTextNode(text.slice(lastIndex)));
//           }
//           if (textNode.parentNode) {
//             textNode.parentNode.replaceChild(frag, textNode);
//           }
//         });
//       }

//       function prepareLinks() {
//         document.querySelectorAll("a[href]").forEach(function (a) {
//           a.setAttribute("target", "_blank");
//           a.setAttribute("rel", "noopener noreferrer");
//         });
//         if (document.body) {
//           linkifyTextNodes(document.body);
//         }
//       }

//       function triggerOpen(href) {
//         if (!href) return;
//         try {
//           if (window.parent && window.parent !== window) {
//             window.parent.postMessage({ type: "CLASS_INSTRUCTIONS_OPEN_LINK", url: href }, "*");
//           }
//         } catch (_) {}
//         try {
//           var win = window.open(href, "_blank", "noopener,noreferrer");
//           if (!win && window.top && window.top !== window) {
//             window.top.open(href, "_blank", "noopener,noreferrer");
//           }
//         } catch (_) {}
//       }

//       document.addEventListener("click", function (event) {
//         var anchor = event.target && event.target.closest ? event.target.closest("a[href]") : null;
//         if (!anchor) return;
//         var href = normalizeHref(anchor.getAttribute("href"));
//         if (!href) return;
//         event.preventDefault();
//         event.stopPropagation();
//         triggerOpen(href);
//       }, true);

//       function sendHeight() {
//         var h = Math.max(
//           document.documentElement ? document.documentElement.scrollHeight : 0,
//           document.body ? document.body.scrollHeight : 0
//         );
//         if (h > 0 && window.parent) {
//           window.parent.postMessage({ type: "CLASS_INSTRUCTIONS_HEIGHT", height: h }, "*");
//         }
//       }

//       function onReady() {
//         prepareLinks();
//         sendHeight();
//         setTimeout(sendHeight, 150);
//         setTimeout(sendHeight, 500);
//       }

//       if (document.readyState === "loading") {
//         document.addEventListener("DOMContentLoaded", onReady);
//       } else {
//         onReady();
//       }
//       window.addEventListener("load", onReady);

//       if (typeof ResizeObserver !== "undefined" && document.body) {
//         new ResizeObserver(sendHeight).observe(document.body);
//       }
//     })();
//   </script>
// `;

// function buildStyledInstructionDoc(html) {
//   const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; font-src data:">`;
//   const injectBeforeCloseHead = `${csp}${DYNAMIC_HTML_STYLES}`;
//   const injectBeforeCloseBody = `${IFRAME_BRIDGE_SCRIPT}`;

//   let doc = String(html || "");
//   if (/<\/head>/i.test(doc)) {
//     doc = doc.replace(/<\/head>/i, `${injectBeforeCloseHead}</head>`);
//   } else {
//     doc = `${injectBeforeCloseHead}${doc}`;
//   }

//   if (/<\/body>/i.test(doc)) {
//     doc = doc.replace(/<\/body>/i, `${injectBeforeCloseBody}</body>`);
//   } else {
//     doc = `${doc}${injectBeforeCloseBody}`;
//   }
//   return doc;
// }

// function normalizeInstructions(raw, classId) {
//   const d = raw?.data ?? raw ?? {};
//   const finalSections = d.final_sections ?? {};
//   const contactDetails =
//     finalSections.contact_details ??
//     d.contact_details ??
//     d.contact?.details ??
//     "";
//   const ageCriteria = Array.isArray(d.age_criteria)
//     ? d.age_criteria
//         .map((item) => item.description)
//         .filter(Boolean)
//         .join(" ")
//     : (d.ageCriteria ?? d.age_criteria ?? "");
//   const installments =
//     d.feeStructure?.installments ??
//     d.fee_structure?.installments ??
//     d.installments ??
//     [];
//   return {
//     instructionHtml:
//       typeof d.instruction_html === "string" ? d.instruction_html.trim() : "",
//     label: d.label ?? d.class_name ?? d.className ?? classId,
//     academicYear:
//       d.academic_yr ??
//       d.academicYear ??
//       d.academic_year ??
//       d.academicYr ??
//       d.year ??
//       "",
//     admissionTitle: d.admissionTitle ?? d.admission_title ?? d.title ?? "",
//     subtitle: d.subtitle ?? "",
//     procedureNote:
//       d.procedureNote ??
//       d.procedure_note ??
//       d.procedure ??
//       d.instructions?.map((item) => item.instruction) ??
//       [],
//     importantDates:
//       d.importantDates ??
//       d.dates ??
//       (Array.isArray(d.important_dates)
//         ? d.important_dates.map((item) => ({
//             date: item.event_date,
//             time: item.event_time,
//             description: item.description,
//           }))
//         : []),
//     requiredDocuments:
//       d.requiredDocuments ??
//       d.documents ??
//       (Array.isArray(d.required_documents)
//         ? d.required_documents.map((item) => ({
//             title: item.document_title,
//             description: item.description,
//           }))
//         : []),
//     ageCriteria,
//     feeStructure: {
//       totalFee: Number(
//         d.feeStructure?.totalFee ??
//           d.fee_structure?.total_annual_fee ??
//           d.total_fee ??
//           0,
//       ),
//       installments: installments.flatMap((item) => {
//         if (item.label || item.amount)
//           return [
//             { label: item.label, amount: Number(item.amount), note: item.note },
//           ];
//         return [
//           {
//             label: "First Installment",
//             amount: Number(item.first_installment),
//             note: item.payment_instructions,
//           },
//           {
//             label: "Second Installment",
//             amount: Number(item.second_installment),
//             note: item.payment_instructions,
//           },
//           {
//             label: "Third Installment",
//             amount: Number(item.third_installment),
//             note: item.payment_instructions,
//           },
//         ].filter((installment) => installment.amount > 0);
//       }),
//     },
//     importantNotes:
//       d.importantNotes ??
//       d.important_notes ??
//       d.notes?.map((item) => ({ title: item.note_title, text: item.note })) ??
//       [],
//     contact: {
//       emails: d.contact?.emails ?? d.contact_emails ?? [],
//       phones: d.contact?.phones ?? d.contact_phones ?? [],
//       hours: d.contact?.hours ?? d.contact_hours ?? "",
//       heading:
//         finalSections.contact_heading ??
//         d.contact_heading ??
//         d.contact?.heading ??
//         "Contact Details",
//       details: contactDetails,
//       principal:
//         d.contact?.principal ??
//         d.principal ??
//         finalSections.principal_name ??
//         "",
//       principalDesignation:
//         d.contact?.principalDesignation ??
//         d.principal_designation ??
//         finalSections.principal_designation ??
//         "Principal",
//     },
//     applicationButtonText:
//       d.application_button_text ??
//       d.applicationButtonText ??
//       finalSections.application_button_text ??
//       "Proceed to Application Form",
//   };
// }

// function ClassInstructions() {
//   const { classId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const iframeRef = useRef(null);

//   const [classData, setClassData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [notFound, setNotFound] = useState(false);
//   const [iframeHeight, setIframeHeight] = useState(640);

//   useEffect(() => {
//     const onMessage = (event) => {
//       const payload = event?.data;
//       if (!payload || typeof payload !== "object") return;

//       if (
//         payload.type === "CLASS_INSTRUCTIONS_HEIGHT" &&
//         typeof payload.height === "number" &&
//         payload.height > 120 &&
//         (!iframeRef.current || event.source === iframeRef.current.contentWindow)
//       ) {
//         setIframeHeight(Math.min(Math.max(payload.height + 24, 420), 6000));
//         return;
//       }

//       if (
//         payload.type === "CLASS_INSTRUCTIONS_OPEN_LINK" &&
//         typeof payload.url === "string"
//       ) {
//         try {
//           const parsed = new URL(payload.url);
//           if (["http:", "https:", "mailto:"].includes(parsed.protocol)) {
//             window.open(parsed.toString(), "_blank", "noopener,noreferrer");
//           }
//         } catch {
//           // Ignore malformed URLs
//         }
//       }
//     };
//     window.addEventListener("message", onMessage);
//     return () => window.removeEventListener("message", onMessage);
//   }, []);

//   useEffect(() => {
//     let cancelled = false;
//     async function load() {
//       setLoading(true);
//       setNotFound(false);
//       setIframeHeight(640);
//       try {
//         let academicYr = location.state?.academicYr;
//         let matchingClass = null;
//         if (!academicYr) {
//           const classesResult = await getClasses();
//           const classes = classesResult.data ?? classesResult;
//           matchingClass = Array.isArray(classes)
//             ? classes.find(
//                 (item) => String(item.id ?? item.class_id) === String(classId),
//               )
//             : null;
//           academicYr =
//             matchingClass?.academic_yr ??
//             matchingClass?.academicYear ??
//             matchingClass?.academic_year ??
//             matchingClass?.academicYr ??
//             "";
//         }
//         const raw = await getInstructions(classId, academicYr);
//         const normalized = normalizeInstructions(raw, classId);

//         if (!matchingClass) {
//           const classesResult = await getClasses();
//           const classes = classesResult.data ?? classesResult;
//           matchingClass = Array.isArray(classes)
//             ? classes.find(
//                 (item) => String(item.id ?? item.class_id) === String(classId),
//               )
//             : null;
//         }
//         if (matchingClass) {
//           normalized.label = formatClassLabel(matchingClass);
//           normalized.academicYear =
//             normalized.academicYear ||
//             matchingClass.academic_yr ||
//             matchingClass.academicYear ||
//             matchingClass.academic_year ||
//             matchingClass.academicYr ||
//             academicYr ||
//             "";
//         }

//         if (!cancelled) setClassData(normalized);
//       } catch (err) {
//         if (!cancelled) {
//           if (err?.response?.status === 404) {
//             setNotFound(true);
//           } else {
//             toast.error(
//               getErrorMessage(err, "Could not load admission instructions."),
//             );
//           }
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     }
//     load();
//     return () => {
//       cancelled = true;
//     };
//   }, [classId, location.state?.academicYr]);

//   if (loading) {
//     return (
//       <ClassLayout>
//         <p className="text-center text-slate-500 py-10">
//           Loading instructions...
//         </p>
//       </ClassLayout>
//     );
//   }

//   if (notFound || !classData) {
//     return (
//       <ClassLayout>
//         <p className="text-center text-slate-600 py-10">
//           Instructions are not available for the selected class.
//         </p>
//       </ClassLayout>
//     );
//   }

//   if (classData.instructionHtml) {
//     const styledDoc = buildStyledInstructionDoc(classData.instructionHtml);
//     return (
//       <ClassLayout>
//         <div className="max-w-5xl mx-auto space-y-4">
//           <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//             <div
//               className="h-1.5 w-full"
//               style={{ backgroundColor: "#C03078" }}
//             />
//             <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
//               <div>
//                 <h1 className="text-sm sm:text-base font-semibold text-slate-800">
//                   Admission Instructions
//                 </h1>
//                 <p className="text-xs text-slate-500">
//                   {classData.label && classData.label !== classId
//                     ? classData.label.split(" (")[0]
//                     : "Class Instructions"}
//                   {classData.academicYear ? ` (${classData.academicYear})` : ""}
//                 </p>
//               </div>
//             </div>
//             <iframe
//               ref={iframeRef}
//               title="Admission instructions"
//               sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
//               srcDoc={styledDoc}
//               style={{ height: `${iframeHeight}px` }}
//               className="w-full border-0 block bg-white"
//             />
//           </div>

//           <div className="sticky bottom-3 z-20 bg-white/95 backdrop-blur border border-slate-200 rounded-xl shadow-sm px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
//             <p className="text-xs text-slate-600 text-center sm:text-left">
//               Please review the instructions above before continuing.
//             </p>
//             <button
//               type="button"
//               onClick={() =>
//                 navigate(`/class/${classId}/application/student`, {
//                   state: {
//                     classType: location.state?.classType,
//                     existingForms: location.state?.existingForms,
//                   },
//                 })
//               }
//               className="w-full sm:w-auto bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light transition-colors whitespace-nowrap"
//             >
//               → {classData.applicationButtonText}
//             </button>
//           </div>
//         </div>
//       </ClassLayout>
//     );
//   }

//   return (
//     <ClassLayout>
//       <div className="space-y-6">
//         <div className="bg-teal-600 text-white text-sm px-4 py-3 rounded-lg space-y-1">
//           <p className="font-semibold">{classData.admissionTitle}</p>
//           {classData.subtitle && (
//             <p className="text-teal-50 text-xs">{classData.subtitle}</p>
//           )}
//         </div>

//         <div className="bg-white rounded-xl shadow-sm p-6">
//           <h2 className="font-bold text-slate-800 mb-3 underline text-center">
//             Details, Instructions and Procedure for{" "}
//             {classData.label.split(" (")[0]} Admissions
//             {classData.academicYear ? ` ${classData.academicYear}` : ""}
//           </h2>
//           <ul className="list-disc list-outside pl-5 space-y-2 text-sm text-slate-700">
//             {classData.procedureNote.map((point, i) => (
//               <li key={i}>{point}</li>
//             ))}
//           </ul>
//         </div>

//         <div>
//           <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-t-lg text-center">
//             Important Dates & Deadlines
//           </div>
//           <div className="bg-white rounded-b-lg shadow-sm overflow-x-auto">
//             <table className="w-full text-sm text-left">
//               <thead>
//                 <tr className="bg-slate-200 text-slate-700">
//                   <th className="py-2 px-4">Date</th>
//                   <th className="py-2 px-4">Time</th>
//                   <th className="py-2 px-4">Description</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {classData.importantDates.map((item, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 last:border-0"
//                   >
//                     <td className="py-2 px-4 text-slate-700 font-medium">
//                       {item.date}
//                     </td>
//                     <td className="py-2 px-4 text-slate-600">{item.time}</td>
//                     <td className="py-2 px-4 text-slate-700">
//                       {item.description}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         <div>
//           <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-t-lg">
//             Documents Required to be Uploaded on the Online Portal
//           </div>
//           <div className="bg-white rounded-b-lg shadow-sm p-6 space-y-3">
//             {classData.requiredDocuments.map((doc, i) => (
//               <div key={i}>
//                 <p className="text-sm font-semibold text-slate-800 underline">
//                   {i + 1}. {doc.title}
//                 </p>
//                 <p className="text-xs text-slate-600 mt-0.5 whitespace-pre-line">
//                   {doc.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
//           <p className="text-sm font-semibold text-indigo-900">Age Criteria</p>
//           <p className="text-sm text-indigo-700">{classData.ageCriteria}</p>
//         </div>

//         <div className="bg-white rounded-xl shadow-sm p-6">
//           <h3 className="font-bold text-slate-800 mb-3 underline">
//             Fee Structure
//           </h3>
//           <p className="text-sm text-slate-700 mb-1">
//             Total fee for the entire year —{" "}
//             <span className="font-semibold">
//               Rs. {classData.feeStructure.totalFee.toLocaleString()}/-
//             </span>
//           </p>
//           <p className="text-sm text-slate-700 mb-4">
//             This total fee can be paid in three installments, or in full as a{" "}
//             <span className="font-semibold">
//               one-time payment of Rs.{" "}
//               {classData.feeStructure.totalFee.toLocaleString()}/-
//             </span>{" "}
//             during the admission itself.
//           </p>
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//             {classData.feeStructure.installments.map((inst, i) => {
//               const colors = ["bg-orange-100", "bg-green-100", "bg-purple-100"];
//               return (
//                 <div key={i} className={`${colors[i % 3]} rounded-lg p-4`}>
//                   <p className="text-xs font-bold text-slate-700 underline">
//                     {inst.label}
//                   </p>
//                   <p className="text-lg font-bold text-slate-800 mt-1">
//                     Rs. {inst.amount.toLocaleString()}/-
//                   </p>
//                   <p className="text-xs text-slate-600 mt-1 whitespace-pre-line">
//                     {inst.note}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         <div>
//           <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-3 rounded-t-lg">
//             Important Considerations to be Noted:
//           </div>
//           <div className="bg-gradient-to-b from-indigo-50 to-white rounded-b-lg shadow-sm p-6">
//             <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-200">
//               <span className="bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded-md">
//                 NOTE
//               </span>
//               <div>
//                 <p className="text-sm font-bold text-slate-800">
//                   Important Admission Notes
//                 </p>
//                 <p className="text-xs text-slate-500">
//                   Read carefully — limited seats & final decisions by the school
//                   management.
//                 </p>
//               </div>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               {classData.importantNotes.map((note, i) => {
//                 const colors = [
//                   "#F87171",
//                   "#FBBF24",
//                   "#34D399",
//                   "#60A5FA",
//                   "#C084FC",
//                   "#22D3EE",
//                   "#F472B6",
//                   "#A3E635",
//                 ];
//                 return (
//                   <div key={i} className="flex gap-3">
//                     <div
//                       className="w-8 h-8 rounded-lg text-white text-sm font-bold flex items-center justify-center flex-shrink-0"
//                       style={{ backgroundColor: colors[i % colors.length] }}
//                     >
//                       {i + 1}
//                     </div>
//                     <div>
//                       <p className="text-sm font-semibold text-slate-800">
//                         {note.title}
//                       </p>
//                       <p className="text-xs text-slate-600 mt-0.5">
//                         {note.text}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>

//         <div>
//           <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-t-lg">
//             {classData.contact.heading}
//           </div>
//           <div className="bg-white rounded-b-lg shadow-sm p-6 text-sm text-slate-700 space-y-1">
//             {classData.contact.details ? (
//               <p className="whitespace-pre-line">{classData.contact.details}</p>
//             ) : (
//               <>
//                 {classData.contact.emails.length > 0 && (
//                   <>
//                     <p>In case of any query, please mail to:</p>
//                     {classData.contact.emails.map((email) => (
//                       <p key={email} className="text-blue-700">
//                         {email}
//                       </p>
//                     ))}
//                   </>
//                 )}
//                 {classData.contact.phones.length > 0 && (
//                   <p className="pt-2">
//                     Contact on: {classData.contact.phones.join(" / ")}
//                   </p>
//                 )}
//                 {classData.contact.hours && <p>{classData.contact.hours}</p>}
//               </>
//             )}
//             <p className="pt-3 font-semibold text-slate-800 text-center">
//               {classData.contact.principal}
//             </p>
//             {classData.contact.principalDesignation && (
//               <p className="text-xs text-center text-slate-500 mb-4 whitespace-pre-line leading-relaxed">
//                 {classData.contact.principalDesignation}
//               </p>
//             )}
//             <div className="text-center">
//               <button
//                 onClick={() =>
//                   navigate(`/class/${classId}/application/student`, {
//                     state: {
//                       classType: location.state?.classType,
//                       existingForms: location.state?.existingForms,
//                     },
//                   })
//                 }
//                 className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light"
//               >
//                 → {classData.applicationButtonText}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </ClassLayout>
//   );
// }

// export default ClassInstructions;
import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import ClassLayout from "../layouts/ClassLayout";
import { getClasses, getInstructions } from "../services/applicationService";
import { getErrorMessage } from "../services/apiHelpers";
import { formatClassLabel } from "../utils/classLabel";

const DYNAMIC_HTML_STYLES = `
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
      width: 100% !important;
      max-width: 100% !important;
      overflow-x: hidden !important;
    }
    body {
      padding: clamp(14px, 3vw, 32px) !important;
      font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif !important;
      font-size: 14px !important;
      line-height: 1.65 !important;
      color: #334155 !important;
      word-wrap: break-word !important;
      overflow-wrap: break-word !important;
    }
    p {
      margin: 0 0 10px !important;
      max-width: 100% !important;
      white-space: pre-wrap !important;
    }
    p.blank {
      min-height: 8px !important;
      margin: 0 !important;
    }
    p.bullet {
      position: relative;
      padding-left: 22px !important;
      margin-bottom: 8px !important;
    }
    a, a * {
      color: #2563eb !important;
      text-decoration: underline !important;
      cursor: pointer !important;
<<<<<<< HEAD
      word-break: break-word;
=======
      word-break: break-word !important;
      overflow-wrap: anywhere !important;
>>>>>>> 5d72389103dd3ebb9f880089ac2685d072f789f3
    }
    span[style*="background-color:yellow"],
    span[style*="background-color: yellow"] {
      background-color: #fef3c7 !important;
      color: #92400e !important;
      padding: 1px 6px !important;
      border-radius: 4px !important;
      text-decoration: none !important;
    }
    span[style*="background-color:#FFE599"],
    span[style*="background-color: #FFE599"] {
      background-color: #ffedd5 !important;
      color: #9a3412 !important;
      padding: 1px 5px !important;
      border-radius: 4px !important;
    }
    table {
      width: 100% !important;
      max-width: 100% !important;
      border-collapse: collapse !important;
      margin: 14px 0 !important;
      font-size: 13px !important;
      border: 1px solid #cbd5e1 !important;
      table-layout: auto !important;
    }
    th {
      background: #0f766e !important;
      color: #ffffff !important;
      font-weight: 600 !important;
      padding: 9px 12px !important;
      border: 1px solid #0f766e !important;
      text-align: left !important;
    }
    th p, th span {
      color: #ffffff !important;
      margin: 0 !important;
    }
    td {
      padding: 8px 12px !important;
      border: 1px solid #e2e8f0 !important;
      color: #334155 !important;
      vertical-align: top !important;
    }
    tbody tr:nth-child(even) {
      background: #f8fafc !important;
    }
    @media (max-width: 640px) {
      body {
        padding: 12px !important;
        font-size: 13px !important;
      }
      p, p.bullet, p.notice, p.heading {
        text-align: left !important;
        padding-left: 16px !important;
      }
      p:not(.bullet) {
        padding-left: 0 !important;
      }
      span[style*="font-size:14pt"],
      span[style*="font-size:13pt"] {
        font-size: 15px !important;
      }
      table {
        display: block;
        width: 100% !important;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }
      th, td {
        padding: 7px 8px !important;
        white-space: normal !important;
      }
    }
  </style>
`;

const IFRAME_BRIDGE_SCRIPT = `
  <script>
    (function () {
<<<<<<< HEAD
      var URL_REGEX = /((?:https?:\\/\\/|www\\.)[^\\s<>"')]+|(?:[a-z0-9-]+\\.)+(?:edu\\.in|ac\\.in|gov\\.in|org\\.in|co\\.in|in|com|org|net)(?:\\/[^\\s<>"')]*)?)/gi;

      function normalizeHref(raw) {
        var val = String(raw || "").replace(/[.,;:!?]+$/, "").trim();
        if (!val) return "";
        if (/^mailto:/i.test(val)) return val;
        if (/^https?:\\/\\//i.test(val)) return val;
        return "https://" + val;
      }

      function linkifyTextNodes(root) {
        if (!root || !document.createTreeWalker) return;
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        var nodes = [];
        var current;
        while ((current = walker.nextNode())) {
          var parent = current.parentElement;
          if (!parent || parent.closest("a, script, style, textarea")) continue;
          if (URL_REGEX.test(current.nodeValue || "")) {
            nodes.push(current);
          }
          URL_REGEX.lastIndex = 0;
        }

        nodes.forEach(function (textNode) {
          var text = textNode.nodeValue || "";
          var frag = document.createDocumentFragment();
          var lastIndex = 0;
          var match;
          URL_REGEX.lastIndex = 0;

          while ((match = URL_REGEX.exec(text)) !== null) {
            var matched = match[0];
            var start = match.index;
            if (start > lastIndex) {
              frag.appendChild(document.createTextNode(text.slice(lastIndex, start)));
            }
            var clean = matched.replace(/[.,;:!?]+$/, "");
            var trailing = matched.slice(clean.length);
            var href = normalizeHref(clean);

            if (href) {
              var a = document.createElement("a");
              a.href = href;
              a.textContent = clean;
              a.target = "_blank";
              a.rel = "noopener noreferrer";
              frag.appendChild(a);
            } else {
              frag.appendChild(document.createTextNode(clean));
            }
            if (trailing) {
              frag.appendChild(document.createTextNode(trailing));
            }
            lastIndex = start + matched.length;
          }

          if (lastIndex < text.length) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex)));
          }
          if (textNode.parentNode) {
            textNode.parentNode.replaceChild(frag, textNode);
          }
        });
      }

      function prepareLinks() {
        document.querySelectorAll("a[href]").forEach(function (a) {
          a.setAttribute("target", "_blank");
          a.setAttribute("rel", "noopener noreferrer");
        });
        if (document.body) {
          linkifyTextNodes(document.body);
        }
      }

      function triggerOpen(href) {
=======
      function normalizeAnchorHref(raw) {
        var val = String(raw || "").trim();
        if (!val) return "";
        if (/^(javascript|data|vbscript):/i.test(val)) return "";
        if (/^mailto:/i.test(val)) return val;
        if (/^https?:\\/\\//i.test(val)) return val;
        return "https://" + val.replace(/^\\/+/, "");
      }

      function prepareAnchors() {
        document.querySelectorAll("a[href]").forEach(function (anchor) {
          var normalized = normalizeAnchorHref(anchor.getAttribute("href"));
          if (normalized) {
            anchor.setAttribute("data-safe-href", normalized);
          }
          anchor.setAttribute("target", "_blank");
          anchor.setAttribute("rel", "noopener noreferrer");
        });
      }

      function openInNewTab(href) {
>>>>>>> 5d72389103dd3ebb9f880089ac2685d072f789f3
        if (!href) return;
        try {
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: "CLASS_INSTRUCTIONS_OPEN_LINK", url: href }, "*");
          }
        } catch (_) {}
        try {
          var win = window.open(href, "_blank", "noopener,noreferrer");
          if (!win && window.top && window.top !== window) {
            window.top.open(href, "_blank", "noopener,noreferrer");
          }
        } catch (_) {}
      }

      document.addEventListener("click", function (event) {
<<<<<<< HEAD
        var anchor = event.target && event.target.closest ? event.target.closest("a[href]") : null;
        if (!anchor) return;
        var href = normalizeHref(anchor.getAttribute("href"));
        if (!href) return;
        event.preventDefault();
        event.stopPropagation();
        triggerOpen(href);
=======
        var anchor = event.target && event.target.closest
          ? event.target.closest("a[href]")
          : null;
        if (!anchor) return;
        var href = anchor.getAttribute("data-safe-href") || normalizeAnchorHref(anchor.getAttribute("href"));
        if (!href) return;
        event.preventDefault();
        event.stopPropagation();
        openInNewTab(href);
>>>>>>> 5d72389103dd3ebb9f880089ac2685d072f789f3
      }, true);

      function sendHeight() {
        var h = Math.max(
          document.documentElement ? document.documentElement.scrollHeight : 0,
          document.body ? document.body.scrollHeight : 0
        );
        if (h > 0 && window.parent) {
          window.parent.postMessage({ type: "CLASS_INSTRUCTIONS_HEIGHT", height: h }, "*");
        }
      }

      function onReady() {
<<<<<<< HEAD
        prepareLinks();
=======
        prepareAnchors();
>>>>>>> 5d72389103dd3ebb9f880089ac2685d072f789f3
        sendHeight();
        setTimeout(sendHeight, 150);
        setTimeout(sendHeight, 500);
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", onReady);
      } else {
        onReady();
      }
      window.addEventListener("load", onReady);

      if (typeof ResizeObserver !== "undefined" && document.body) {
        new ResizeObserver(sendHeight).observe(document.body);
      }
    })();
  </script>
`;

function buildStyledInstructionDoc(html) {
  const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; font-src data:">`;
  const injectBeforeCloseHead = `${csp}${DYNAMIC_HTML_STYLES}`;
  const injectBeforeCloseBody = `${IFRAME_BRIDGE_SCRIPT}`;

  let doc = String(html || "");
  if (/<\/head>/i.test(doc)) {
    doc = doc.replace(/<\/head>/i, `${injectBeforeCloseHead}</head>`);
  } else {
    doc = `${injectBeforeCloseHead}${doc}`;
  }

  if (/<\/body>/i.test(doc)) {
    doc = doc.replace(/<\/body>/i, `${injectBeforeCloseBody}</body>`);
  } else {
    doc = `${doc}${injectBeforeCloseBody}`;
  }
  return doc;
}

function normalizeInstructions(raw, classId) {
  const d = raw?.data ?? raw ?? {};
  const finalSections = d.final_sections ?? {};
  const contactDetails =
    finalSections.contact_details ??
    d.contact_details ??
    d.contact?.details ??
    "";
  const ageCriteria = Array.isArray(d.age_criteria)
    ? d.age_criteria
        .map((item) => item.description)
        .filter(Boolean)
        .join(" ")
    : (d.ageCriteria ?? d.age_criteria ?? "");
  const installments =
    d.feeStructure?.installments ??
    d.fee_structure?.installments ??
    d.installments ??
    [];
  return {
    instructionHtml:
      typeof d.instruction_html === "string" ? d.instruction_html.trim() : "",
    label: d.label ?? d.class_name ?? d.className ?? classId,
    academicYear:
      d.academic_yr ??
      d.academicYear ??
      d.academic_year ??
      d.academicYr ??
      d.year ??
      "",
    admissionTitle: d.admissionTitle ?? d.admission_title ?? d.title ?? "",
    subtitle: d.subtitle ?? "",
    procedureNote:
      d.procedureNote ??
      d.procedure_note ??
      d.procedure ??
      d.instructions?.map((item) => item.instruction) ??
      [],
    importantDates:
      d.importantDates ??
      d.dates ??
      (Array.isArray(d.important_dates)
        ? d.important_dates.map((item) => ({
            date: item.event_date,
            time: item.event_time,
            description: item.description,
          }))
        : []),
    requiredDocuments:
      d.requiredDocuments ??
      d.documents ??
      (Array.isArray(d.required_documents)
        ? d.required_documents.map((item) => ({
            title: item.document_title,
            description: item.description,
          }))
        : []),
    ageCriteria,
    feeStructure: {
      totalFee: Number(
        d.feeStructure?.totalFee ??
          d.fee_structure?.total_annual_fee ??
          d.total_fee ??
          0,
      ),
      installments: installments.flatMap((item) => {
        if (item.label || item.amount)
          return [
            { label: item.label, amount: Number(item.amount), note: item.note },
          ];
        return [
          {
            label: "First Installment",
            amount: Number(item.first_installment),
            note: item.payment_instructions,
          },
          {
            label: "Second Installment",
            amount: Number(item.second_installment),
            note: item.payment_instructions,
          },
          {
            label: "Third Installment",
            amount: Number(item.third_installment),
            note: item.payment_instructions,
          },
        ].filter((installment) => installment.amount > 0);
      }),
    },
    importantNotes:
      d.importantNotes ??
      d.important_notes ??
      d.notes?.map((item) => ({ title: item.note_title, text: item.note })) ??
      [],
    contact: {
      emails: d.contact?.emails ?? d.contact_emails ?? [],
      phones: d.contact?.phones ?? d.contact_phones ?? [],
      hours: d.contact?.hours ?? d.contact_hours ?? "",
      heading:
        finalSections.contact_heading ??
        d.contact_heading ??
        d.contact?.heading ??
        "Contact Details",
      details: contactDetails,
      principal:
        d.contact?.principal ??
        d.principal ??
        finalSections.principal_name ??
        "",
      principalDesignation:
        d.contact?.principalDesignation ??
        d.principal_designation ??
        finalSections.principal_designation ??
        "Principal",
    },
    applicationButtonText:
      d.application_button_text ??
      d.applicationButtonText ??
      finalSections.application_button_text ??
      "Proceed to Application Form",
  };
}

function ClassInstructions() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const iframeRef = useRef(null);

  const [classData, setClassData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [iframeHeight, setIframeHeight] = useState(640);

  useEffect(() => {
    const onMessage = (event) => {
      const payload = event?.data;
      if (!payload || typeof payload !== "object") return;

      if (
        payload.type === "CLASS_INSTRUCTIONS_HEIGHT" &&
        typeof payload.height === "number" &&
        payload.height > 120 &&
        (!iframeRef.current || event.source === iframeRef.current.contentWindow)
      ) {
        setIframeHeight(Math.min(Math.max(payload.height + 24, 420), 6000));
        return;
      }

      if (
        payload.type === "CLASS_INSTRUCTIONS_OPEN_LINK" &&
        typeof payload.url === "string"
      ) {
        try {
          const parsed = new URL(payload.url);
          if (["http:", "https:", "mailto:"].includes(parsed.protocol)) {
            window.open(parsed.toString(), "_blank", "noopener,noreferrer");
          }
        } catch {
          // Ignore malformed URLs
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setNotFound(false);
      setIframeHeight(640);
      try {
        let academicYr = location.state?.academicYr;
        let matchingClass = null;
        if (!academicYr) {
          const classesResult = await getClasses();
          const classes = classesResult.data ?? classesResult;
          matchingClass = Array.isArray(classes)
            ? classes.find(
                (item) => String(item.id ?? item.class_id) === String(classId),
              )
            : null;
          academicYr =
            matchingClass?.academic_yr ??
            matchingClass?.academicYear ??
            matchingClass?.academic_year ??
            matchingClass?.academicYr ??
            "";
        }
        const raw = await getInstructions(classId, academicYr);
        const normalized = normalizeInstructions(raw, classId);

        if (!matchingClass) {
          const classesResult = await getClasses();
          const classes = classesResult.data ?? classesResult;
          matchingClass = Array.isArray(classes)
            ? classes.find(
                (item) => String(item.id ?? item.class_id) === String(classId),
              )
            : null;
        }
        if (matchingClass) {
          normalized.label = formatClassLabel(matchingClass);
          normalized.academicYear =
            normalized.academicYear ||
            matchingClass.academic_yr ||
            matchingClass.academicYear ||
            matchingClass.academic_year ||
            matchingClass.academicYr ||
            academicYr ||
            "";
        }

        if (!cancelled) setClassData(normalized);
      } catch (err) {
        if (!cancelled) {
          if (err?.response?.status === 404) {
            setNotFound(true);
          } else {
            toast.error(
              getErrorMessage(err, "Could not load admission instructions."),
            );
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [classId, location.state?.academicYr]);

  if (loading) {
    return (
      <ClassLayout>
        <p className="text-center text-slate-500 py-10">
          Loading instructions...
        </p>
      </ClassLayout>
    );
  }

  if (notFound || !classData) {
    return (
      <ClassLayout>
        <p className="text-center text-slate-600 py-10">
          Instructions are not available for the selected class.
        </p>
      </ClassLayout>
    );
  }

  if (classData.instructionHtml) {
    const styledDoc = buildStyledInstructionDoc(classData.instructionHtml);
    return (
      <ClassLayout>
        <div className="w-full max-w-5xl mx-auto space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: "#C03078" }}
            />
            <div className="px-4 sm:px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-sm sm:text-base font-semibold text-slate-800">
                  Admission Instructions
                </h1>
                <p className="text-xs text-slate-500">
                  {classData.label && classData.label !== classId
                    ? classData.label.split(" (")[0]
                    : "Class Instructions"}
                  {classData.academicYear ? ` (${classData.academicYear})` : ""}
                </p>
              </div>
            </div>
<<<<<<< HEAD
            <iframe
              ref={iframeRef}
              title="Admission instructions"
              sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
              srcDoc={styledDoc}
              style={{ height: `${iframeHeight}px` }}
              className="w-full border-0 block bg-white"
            />
=======
            <div className="w-full overflow-x-auto">
              <iframe
                ref={iframeRef}
                title="Admission instructions"
                sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
                srcDoc={styledDoc}
                style={{ height: `${iframeHeight}px` }}
                className="w-full min-w-full border-0 block bg-white"
              />
            </div>
>>>>>>> 5d72389103dd3ebb9f880089ac2685d072f789f3
          </div>

          <div className="sticky bottom-3 z-20 bg-white/95 backdrop-blur border border-slate-200 rounded-xl shadow-sm px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-600 text-center sm:text-left">
              Please review the instructions above before continuing.
            </p>
            <button
              type="button"
              onClick={() =>
                navigate(`/class/${classId}/application/student`, {
                  state: {
                    classType: location.state?.classType,
                    existingForms: location.state?.existingForms,
                  },
                })
              }
              className="w-full sm:w-auto bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light transition-colors whitespace-nowrap"
            >
              → {classData.applicationButtonText}
            </button>
          </div>
        </div>
      </ClassLayout>
    );
  }

  return (
    <ClassLayout>
      <div className="space-y-6">
        <div className="bg-teal-600 text-white text-sm px-4 py-3 rounded-lg space-y-1">
          <p className="font-semibold">{classData.admissionTitle}</p>
          {classData.subtitle && (
            <p className="text-teal-50 text-xs">{classData.subtitle}</p>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="font-bold text-slate-800 mb-3 underline text-center">
            Details, Instructions and Procedure for{" "}
            {classData.label.split(" (")[0]} Admissions
            {classData.academicYear ? ` ${classData.academicYear}` : ""}
          </h2>
          <ul className="list-disc list-outside pl-5 space-y-2 text-sm text-slate-700">
            {classData.procedureNote.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>

        <div>
          <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-t-lg text-center">
            Important Dates & Deadlines
          </div>
          <div className="bg-white rounded-b-lg shadow-sm overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-slate-200 text-slate-700">
                  <th className="py-2 px-4">Date</th>
                  <th className="py-2 px-4">Time</th>
                  <th className="py-2 px-4">Description</th>
                </tr>
              </thead>
              <tbody>
                {classData.importantDates.map((item, i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="py-2 px-4 text-slate-700 font-medium">
                      {item.date}
                    </td>
                    <td className="py-2 px-4 text-slate-600">{item.time}</td>
                    <td className="py-2 px-4 text-slate-700">
                      {item.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-t-lg">
            Documents Required to be Uploaded on the Online Portal
          </div>
          <div className="bg-white rounded-b-lg shadow-sm p-6 space-y-3">
            {classData.requiredDocuments.map((doc, i) => (
              <div key={i}>
                <p className="text-sm font-semibold text-slate-800 underline">
                  {i + 1}. {doc.title}
                </p>
                <p className="text-xs text-slate-600 mt-0.5 whitespace-pre-line">
                  {doc.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-indigo-900">Age Criteria</p>
          <p className="text-sm text-indigo-700">{classData.ageCriteria}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-slate-800 mb-3 underline">
            Fee Structure
          </h3>
          <p className="text-sm text-slate-700 mb-1">
            Total fee for the entire year —{" "}
            <span className="font-semibold">
              Rs. {classData.feeStructure.totalFee.toLocaleString()}/-
            </span>
          </p>
          <p className="text-sm text-slate-700 mb-4">
            This total fee can be paid in three installments, or in full as a{" "}
            <span className="font-semibold">
              one-time payment of Rs.{" "}
              {classData.feeStructure.totalFee.toLocaleString()}/-
            </span>{" "}
            during the admission itself.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {classData.feeStructure.installments.map((inst, i) => {
              const colors = ["bg-orange-100", "bg-green-100", "bg-purple-100"];
              return (
                <div key={i} className={`${colors[i % 3]} rounded-lg p-4`}>
                  <p className="text-xs font-bold text-slate-700 underline">
                    {inst.label}
                  </p>
                  <p className="text-lg font-bold text-slate-800 mt-1">
                    Rs. {inst.amount.toLocaleString()}/-
                  </p>
                  <p className="text-xs text-slate-600 mt-1 whitespace-pre-line">
                    {inst.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-3 rounded-t-lg">
            Important Considerations to be Noted:
          </div>
          <div className="bg-gradient-to-b from-indigo-50 to-white rounded-b-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-200">
              <span className="bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded-md">
                NOTE
              </span>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Important Admission Notes
                </p>
                <p className="text-xs text-slate-500">
                  Read carefully — limited seats & final decisions by the school
                  management.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {classData.importantNotes.map((note, i) => {
                const colors = [
                  "#F87171",
                  "#FBBF24",
                  "#34D399",
                  "#60A5FA",
                  "#C084FC",
                  "#22D3EE",
                  "#F472B6",
                  "#A3E635",
                ];
                return (
                  <div key={i} className="flex gap-3">
                    <div
                      className="w-8 h-8 rounded-lg text-white text-sm font-bold flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: colors[i % colors.length] }}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {note.title}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {note.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-t-lg">
            {classData.contact.heading}
          </div>
          <div className="bg-white rounded-b-lg shadow-sm p-6 text-sm text-slate-700 space-y-1">
            {classData.contact.details ? (
              <p className="whitespace-pre-line">{classData.contact.details}</p>
            ) : (
              <>
                {classData.contact.emails.length > 0 && (
                  <>
                    <p>In case of any query, please mail to:</p>
                    {classData.contact.emails.map((email) => (
                      <p key={email} className="text-blue-700">
                        {email}
                      </p>
                    ))}
                  </>
                )}
                {classData.contact.phones.length > 0 && (
                  <p className="pt-2">
                    Contact on: {classData.contact.phones.join(" / ")}
                  </p>
                )}
                {classData.contact.hours && <p>{classData.contact.hours}</p>}
              </>
            )}
            <p className="pt-3 font-semibold text-slate-800 text-center">
              {classData.contact.principal}
            </p>
            {classData.contact.principalDesignation && (
              <p className="text-xs text-center text-slate-500 mb-4 whitespace-pre-line leading-relaxed">
                {classData.contact.principalDesignation}
              </p>
            )}
            <div className="text-center">
              <button
                onClick={() =>
                  navigate(`/class/${classId}/application/student`, {
                    state: {
                      classType: location.state?.classType,
                      existingForms: location.state?.existingForms,
                    },
                  })
                }
                className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light"
              >
                → {classData.applicationButtonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </ClassLayout>
  );
}

export default ClassInstructions;
