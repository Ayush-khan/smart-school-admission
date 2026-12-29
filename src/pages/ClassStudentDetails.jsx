<<<<<<< HEAD
// // // import { useEffect, useState } from "react";
// // // import { useForm } from "react-hook-form";
// // // import { useLocation, useNavigate, useParams } from "react-router-dom";
// // // import {
// // //   saveApplicationSection,
// // //   getApplicationData,
// // // } from "../utils/applicationData";
// // // import { getFormId, getFormIdFromResponse, saveFormId } from "../utils/formId";
// // // import { getClasses, saveStudentDetails } from "../services/applicationService";
// // // import { getErrorMessage } from "../services/apiHelpers";
// // // import { getSessionInfo } from "../utils/session";
// // // import toast from "react-hot-toast";
// // // import ClassLayout from "../layouts/ClassLayout";
// // // import InfoNote from "../components/InfoNote";
// // // import CustomSelect from "../components/CustomSelect";
// // // import ApplicationStepperLayout from "../layouts/ApplicationStepperLayout";
// // // import {
// // //   nameRules,
// // //   dobRulesFor,
// // //   getDobBounds,
// // //   formatDMY,
// // // } from "../utils/validators";
// // // import { formatClassLabel, getClassShift } from "../utils/classLabel";

// // // function ClassStudentDetails() {
// // //   const navigate = useNavigate();
// // //   const location = useLocation();
// // //   const { classId } = useParams();
// // //   const [classData, setClassData] = useState(null);
// // //   const [loadingClass, setLoadingClass] = useState(true);
// // //   const savedData = getApplicationData(classId);

// // //   const {
// // //     register,
// // //     handleSubmit,
// // //     control,
// // //     formState: { errors },
// // //   } = useForm({
// // //     // Additional-info fields used to be saved separately; keep showing drafts saved that way.
// // //     defaultValues: {
// // //       achievements: savedData.additional?.achievements || "",
// // //       bloodGroup: savedData.additional?.bloodGroup || "",
// // //       studAadhar: savedData.additional?.studAadhar || "",
// // //       currentSchoolClass: savedData.additional?.currentSchoolClass || "",
// // //       ...(savedData.student || {}),
// // //     },
// // //     mode: "onChange",
// // //   });

// // //   const [saving, setSaving] = useState(false);
// // //   console.log("result data", savedData);
// // //   useEffect(() => {
// // //     getClasses()
// // //       .then((result) => {
// // //         const classList = result.data ?? result;
// // //         const selectedClassType = location.state?.classType;
// // //         const matchingClasses = classList.filter(
// // //           (item) => String(item.class_id ?? item.id) === String(classId),
// // //         );
// // //         const selected =
// // //           (selectedClassType !== undefined
// // //             ? matchingClasses.find(
// // //                 (item) =>
// // //                   getClassShift(item) === String(selectedClassType).trim(),
// // //               )
// // //             : undefined) ?? matchingClasses[0];
// // //         if (selected) {
// // //           const classType = selectedClassType ?? getClassShift(selected);
// // //           setClassData({
// // //             label: formatClassLabel({ ...selected, type: classType }),
// // //             type: classType,
// // //             dobBounds: getDobBounds(selected),
// // //           });
// // //         }
// // //       })
// // //       .finally(() => setLoadingClass(false));
// // //   }, [classId, location.state?.classType]);

// // //   const onSubmit = async (data) => {
// // //     setSaving(true);
// // //     try {
// // //       const payload = {
// // //         first_name: data.firstName,
// // //         mid_name: data.middleName,
// // //         last_name: data.lastName,
// // //         dob: data.dob,
// // //         birth_place: data.birthPlace,
// // //         mother_tongue: data.motherTongue,
// // //         gender: data.gender,
// // //         religion: data.religion,
// // //         caste: data.caste,
// // //         subcaste: data.subCaste,
// // //         category: data.category,
// // //         // Additional information (all optional)
// // //         acheivements: data.achievements || "",
// // //         blood_group: data.bloodGroup || undefined,
// // //         stud_aadhar: data.studAadhar || "",
// // //         current_school_class: data.currentSchoolClass || "",
// // //         class_id: classId,
// // //         type: classData.type,
// // //         nar_id: getSessionInfo().narId,
// // //       };
// // //       const existingFormId = getFormId(classId);
// // //       if (existingFormId) payload.form_id = existingFormId;

// // //       const result = await saveStudentDetails(payload);
// // //       const serverFormId = getFormIdFromResponse(result);
// // //       if (!serverFormId) {
// // //         throw new Error(
// // //           "Student details were saved, but the server did not return a form_id.",
// // //         );
// // //       }

// // //       saveFormId(classId, serverFormId);
// // //       saveApplicationSection(classId, "student", data);
// // //       toast.success("Student details saved");
// // //       navigate(`/class/${classId}/application/address`);
// // //     } catch (error) {
// // //       toast.error(getErrorMessage(error, "Could not save student details."));
// // //     } finally {
// // //       setSaving(false);
// // //     }
// // //   };

// // //   const inputClass =
// // //     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
// // //   const disabledInputClass =
// // //     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-100 text-slate-500";
// // //   const labelClass = "block text-sm font-medium text-slate-700 mb-1";
// // //   const reqStar = <span className="text-red-500">*</span>;
// // //   const errClass = "text-xs text-red-600 mt-1";

// // //   if (loadingClass)
// // //     return (
// // //       <ClassLayout>
// // //         <p className="text-center text-slate-500 py-10">
// // //           Loading class details...
// // //         </p>
// // //       </ClassLayout>
// // //     );
// // //   if (!classData)
// // //     return (
// // //       <ClassLayout>
// // //         <p className="text-center text-slate-600 py-10">Class not found.</p>
// // //       </ClassLayout>
// // //     );

// // //   return (
// // //     <ClassLayout>
// // //       <ApplicationStepperLayout currentStep={1}>
// // //         <div className="bg-white rounded-xl shadow-sm p-6">
// // //           <h2 className="text-center text-teal-700 font-semibold mb-6 border-b border-slate-200 pb-3">
// // //             🎓 Student Details
// // //           </h2>

// // //           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
// // //             <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
// // //               <div>
// // //                 <label className={labelClass}>{reqStar} First Name</label>
// // //                 <input
// // //                   className={inputClass}
// // //                   {...register("firstName", nameRules("first name", true))}
// // //                 />
// // //                 {errors.firstName && (
// // //                   <p className={errClass}>{errors.firstName.message}</p>
// // //                 )}
// // //               </div>
// // //               <div>
// // //                 <label className={labelClass}>Middle Name</label>
// // //                 <input
// // //                   className={inputClass}
// // //                   {...register("middleName", nameRules("middle name"))}
// // //                 />
// // //                 {errors.middleName && (
// // //                   <p className={errClass}>{errors.middleName.message}</p>
// // //                 )}
// // //               </div>
// // //               <div>
// // //                 <label className={labelClass}>Last Name</label>
// // //                 <input
// // //                   className={inputClass}
// // //                   {...register("lastName", nameRules("last name"))}
// // //                 />
// // //                 {errors.lastName && (
// // //                   <p className={errClass}>{errors.lastName.message}</p>
// // //                 )}
// // //               </div>
// // //               <div>
// // //                 <label className={labelClass}>{reqStar} Class</label>
// // //                 <input
// // //                   className={disabledInputClass}
// // //                   value={classData.label}
// // //                   disabled
// // //                 />
// // //               </div>

// // //               <div>
// // //                 <label className={labelClass}>{reqStar} Date of Birth</label>
// // //                 <input
// // //                   type="date"
// // //                   min={classData.dobBounds.min}
// // //                   max={classData.dobBounds.max}
// // //                   className={inputClass}
// // //                   {...register("dob", dobRulesFor(classData.dobBounds))}
// // //                 />
// // //                 <p className="text-xs text-slate-400 mt-1">
// // //                   Allowed: {formatDMY(classData.dobBounds.min)} to{" "}
// // //                   {formatDMY(classData.dobBounds.max)}
// // //                 </p>
// // //                 {errors.dob && <p className={errClass}>{errors.dob.message}</p>}
// // //               </div>
// // //               <div>
// // //                 <label className={labelClass}>Birth Place</label>
// // //                 <input
// // //                   className={inputClass}
// // //                   {...register("birthPlace", nameRules("birth place"))}
// // //                 />
// // //                 {errors.birthPlace && (
// // //                   <p className={errClass}>{errors.birthPlace.message}</p>
// // //                 )}
// // //               </div>
// // //               <div>
// // //                 <label className={labelClass}>{reqStar} Mother Tongue</label>
// // //                 <input
// // //                   className={inputClass}
// // //                   {...register(
// // //                     "motherTongue",
// // //                     nameRules("mother tongue", true),
// // //                   )}
// // //                 />
// // //                 {errors.motherTongue && (
// // //                   <p className={errClass}>{errors.motherTongue.message}</p>
// // //                 )}
// // //               </div>
// // //               <div>
// // //                 <label className={labelClass}>{reqStar} Gender</label>
// // //                 <CustomSelect
// // //                   control={control}
// // //                   name="gender"
// // //                   rules={{ required: "Required" }}
// // //                   options={["Male", "Female", "Other"]}
// // //                 />
// // //                 {errors.gender && (
// // //                   <p className={errClass}>{errors.gender.message}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <label className={labelClass}>{reqStar} Religion</label>
// // //                 <CustomSelect
// // //                   control={control}
// // //                   name="religion"
// // //                   rules={{ required: "Required" }}
// // //                   options={["Christian", "Hindu", "Muslim", "Sikh", "Other"]}
// // //                 />
// // //                 {errors.religion && (
// // //                   <p className={errClass}>{errors.religion.message}</p>
// // //                 )}
// // //               </div>
// // //               <div>
// // //                 <label className={labelClass}>Caste</label>
// // //                 <input className={inputClass} {...register("caste")} />
// // //               </div>
// // //               <div>
// // //                 <label className={labelClass}>Sub-caste</label>
// // //                 <input className={inputClass} {...register("subCaste")} />
// // //               </div>
// // //               <div>
// // //                 <label className={labelClass}>{reqStar} Category</label>
// // //                 <CustomSelect
// // //                   control={control}
// // //                   name="category"
// // //                   rules={{ required: "Required" }}
// // //                   options={["General", "OBC", "SC", "ST", "Other"]}
// // //                 />
// // //                 {errors.category && (
// // //                   <p className={errClass}>{errors.category.message}</p>
// // //                 )}
// // //               </div>
// // //             </div>

// // //             <div className="pt-2">
// // //               <h2 className="text-center text-teal-700 font-semibold mb-1 border-b border-slate-200 pb-3">
// // //                 ⭐ Additional Information
// // //               </h2>
// // //               <InfoNote className="mt-3 mb-6">
// // //                 All fields in this section are optional.
// // //               </InfoNote>
// // //               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
// // //                 <div>
// // //                   <label className={labelClass}>Student Aadhaar Card No.</label>
// // //                   <input
// // //                     className={inputClass}
// // //                     inputMode="numeric"
// // //                     maxLength={12}
// // //                     {...register("studAadhar", {
// // //                       onChange: (event) => {
// // //                         event.target.value = event.target.value
// // //                           .replace(/\D/g, "")
// // //                           .slice(0, 12);
// // //                       },
// // //                       validate: (value) =>
// // //                         !value ||
// // //                         /^\d{12}$/.test(value) ||
// // //                         "Enter a valid student Aadhaar number.",
// // //                     })}
// // //                   />
// // //                   {errors.studAadhar && (
// // //                     <p className={errClass}>{errors.studAadhar.message}</p>
// // //                   )}
// // //                 </div>
// // //                 <div>
// // //                   <label className={labelClass}>Current School and Class</label>
// // //                   <input
// // //                     className={inputClass}
// // //                     maxLength={50}
// // //                     {...register("currentSchoolClass")}
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label className={labelClass}>Blood Group</label>
// // //                   <CustomSelect
// // //                     control={control}
// // //                     name="bloodGroup"
// // //                     options={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
// // //                   />
// // //                 </div>
// // //               </div>
// // //               <div className="mt-4">
// // //                 <label className={labelClass}>Achievements (If Any)</label>
// // //                 <textarea
// // //                   rows={3}
// // //                   maxLength={500}
// // //                   placeholder="Any notable achievements (academic, sports, cultural, etc.)"
// // //                   className={inputClass}
// // //                   {...register("achievements")}
// // //                 />
// // //               </div>
// // //             </div>

// // //             <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
// // //               <button
// // //                 type="submit"
// // //                 disabled={saving}
// // //                 className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light disabled:opacity-60"
// // //               >
// // //                 {saving ? "Saving..." : "Save & Continue"}
// // //               </button>
// // //             </div>
// // //           </form>
// // //         </div>
// // //       </ApplicationStepperLayout>
// // //     </ClassLayout>
// // //   );
// // // }

// // // export default ClassStudentDetails;
// // // my code class bug fix any
// // import { useEffect, useState } from "react";
// // import { useForm } from "react-hook-form";
// // import { useLocation, useNavigate, useParams } from "react-router-dom";
// // import {
// //   saveApplicationSection,
// //   getApplicationData,
// // } from "../utils/applicationData";
// // import { getFormId, getFormIdFromResponse, saveFormId } from "../utils/formId";
// // import { getClasses, saveStudentDetails } from "../services/applicationService";
// // import { getErrorMessage } from "../services/apiHelpers";
// // import { getSessionInfo } from "../utils/session";
// // import toast from "react-hot-toast";
// // import ClassLayout from "../layouts/ClassLayout";
// // import InfoNote from "../components/InfoNote";
// // import CustomSelect from "../components/CustomSelect";
// // import ApplicationStepperLayout from "../layouts/ApplicationStepperLayout";
// // import {
// //   nameRules,
// //   dobRulesFor,
// //   getDobBounds,
// //   formatDMY,
// // } from "../utils/validators";
// // import { formatClassLabel, getClassShift } from "../utils/classLabel";

// // const normalizeShift = (val) =>
// //   val === null || val === undefined ? "" : String(val).trim();

// // function ClassStudentDetails() {
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const { classId } = useParams();
// //   const [classData, setClassData] = useState(null);
// //   const [loadingClass, setLoadingClass] = useState(true);
// //   const savedData = getApplicationData(classId);

// //   const {
// //     register,
// //     handleSubmit,
// //     control,
// //     formState: { errors },
// //   } = useForm({
// //     defaultValues: {
// //       achievements: savedData.additional?.achievements || "",
// //       bloodGroup: savedData.additional?.bloodGroup || "",
// //       studAadhar: savedData.additional?.studAadhar || "",
// //       currentSchoolClass: savedData.additional?.currentSchoolClass || "",
// //       ...(savedData.student || {}),
// //     },
// //     mode: "onChange",
// //   });

// //   const [saving, setSaving] = useState(false);

// //   useEffect(() => {
// //     setLoadingClass(true);
// //     getClasses()
// //       .then((result) => {
// //         const rawList = Array.isArray(result)
// //           ? result
// //           : Array.isArray(result?.data)
// //             ? result.data
// //             : Array.isArray(result?.data?.data)
// //               ? result.data.data
// //               : [];

// //         const stateClassType = normalizeShift(location.state?.classType);
// //         const storedClassType = normalizeShift(
// //           sessionStorage.getItem(`admission_class_type_${classId}`),
// //         );
// //         const requestedClassType = stateClassType || storedClassType;

// //         if (requestedClassType) {
// //           sessionStorage.setItem(
// //             `admission_class_type_${classId}`,
// //             requestedClassType,
// //           );
// //         }

// //         const matchingClasses = rawList.filter(
// //           (item) => String(item.class_id ?? item.id) === String(classId),
// //         );

// //         const matchedByShift = requestedClassType
// //           ? matchingClasses.find(
// //               (item) =>
// //                 normalizeShift(getClassShift(item)) === requestedClassType,
// //             )
// //           : undefined;

// //         const selected = matchedByShift ?? matchingClasses[0];

// //         if (selected) {
// //           const resolvedType = matchedByShift
// //             ? requestedClassType
// //             : normalizeShift(getClassShift(selected)) || requestedClassType;

// //           setClassData({
// // <<<<<<< HEAD
// //             label: formatClassLabel({ ...selected, type: resolvedType }),
// //             type: resolvedType,
// // =======
// //             label: formatClassLabel({ ...selected, type: classType }),
// //             type: classType,
// //             accountId: selected.account_id,
// // >>>>>>> 546dde50ae231f8224bee5ee7979fffd08e9e2a5
// //             dobBounds: getDobBounds(selected),
// //           });
// //         } else {
// //           setClassData(null);
// //         }
// //       })
// //       .finally(() => setLoadingClass(false));
// //   }, [classId, location.state?.classType]);

// //   const onSubmit = async (data) => {
// //     setSaving(true);
// //     try {
// //       const payload = {
// //         first_name: data.firstName,
// //         mid_name: data.middleName,
// //         last_name: data.lastName,
// //         dob: data.dob,
// //         birth_place: data.birthPlace,
// //         mother_tongue: data.motherTongue,
// //         gender: data.gender,
// //         religion: data.religion,
// //         caste: data.caste,
// //         subcaste: data.subCaste,
// //         category: data.category,
// //         acheivements: data.achievements || "",
// //         blood_group: data.bloodGroup || undefined,
// //         stud_aadhar: data.studAadhar || "",
// //         current_school_class: data.currentSchoolClass || "",
// //         class_id: classId,
// //         account_id: classData.accountId,
// //         type: classData.type,
// //         nar_id: getSessionInfo().narId,
// //       };
// //       const existingFormId = getFormId(classId);
// //       if (existingFormId) payload.form_id = existingFormId;

// //       const result = await saveStudentDetails(payload);
// //       const serverFormId = getFormIdFromResponse(result);
// //       if (!serverFormId) {
// //         throw new Error(
// //           "Student details were saved, but the server did not return a form_id.",
// //         );
// //       }

// //       saveFormId(classId, serverFormId);
// //       saveApplicationSection(classId, "student", data);
// //       toast.success("Student details saved");
// //       navigate(`/class/${classId}/application/address`);
// //     } catch (error) {
// //       toast.error(getErrorMessage(error, "Could not save student details."));
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const inputClass =
// //     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
// //   const disabledInputClass =
// //     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-100 text-slate-500";
// //   const labelClass = "block text-sm font-medium text-slate-700 mb-1";
// //   const reqStar = <span className="text-red-500">*</span>;
// //   const errClass = "text-xs text-red-600 mt-1";

// //   if (loadingClass)
// //     return (
// //       <ClassLayout>
// //         <p className="text-center text-slate-500 py-10">
// //           Loading class details...
// //         </p>
// //       </ClassLayout>
// //     );
// //   if (!classData)
// //     return (
// //       <ClassLayout>
// //         <p className="text-center text-slate-600 py-10">Class not found.</p>
// //       </ClassLayout>
// //     );

// //   return (
// //     <ClassLayout>
// //       <ApplicationStepperLayout currentStep={1}>
// //         <div className="bg-white rounded-xl shadow-sm p-6">
// //           <h2 className="text-center text-teal-700 font-semibold mb-6 border-b border-slate-200 pb-3">
// //             🎓 Student Details
// //           </h2>

// //           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
// //             <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
// //               <div>
// //                 <label className={labelClass}>{reqStar} First Name</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register("firstName", nameRules("first name", true))}
// //                 />
// //                 {errors.firstName && (
// //                   <p className={errClass}>{errors.firstName.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Middle Name</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register("middleName", nameRules("middle name"))}
// //                 />
// //                 {errors.middleName && (
// //                   <p className={errClass}>{errors.middleName.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Last Name</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register("lastName", nameRules("last name"))}
// //                 />
// //                 {errors.lastName && (
// //                   <p className={errClass}>{errors.lastName.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>{reqStar} Class</label>
// //                 <input
// //                   className={disabledInputClass}
// //                   value={classData.label}
// //                   disabled
// //                 />
// //               </div>

// //               <div>
// //                 <label className={labelClass}>{reqStar} Date of Birth</label>
// //                 <input
// //                   type="date"
// //                   min={classData.dobBounds.min}
// //                   max={classData.dobBounds.max}
// //                   className={inputClass}
// //                   {...register("dob", dobRulesFor(classData.dobBounds))}
// //                 />
// //                 <p className="text-xs text-slate-400 mt-1">
// //                   Allowed: {formatDMY(classData.dobBounds.min)} to{" "}
// //                   {formatDMY(classData.dobBounds.max)}
// //                 </p>
// //                 {errors.dob && <p className={errClass}>{errors.dob.message}</p>}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Birth Place</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register("birthPlace", nameRules("birth place"))}
// //                 />
// //                 {errors.birthPlace && (
// //                   <p className={errClass}>{errors.birthPlace.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>{reqStar} Mother Tongue</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register(
// //                     "motherTongue",
// //                     nameRules("mother tongue", true),
// //                   )}
// //                 />
// //                 {errors.motherTongue && (
// //                   <p className={errClass}>{errors.motherTongue.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>{reqStar} Gender</label>
// //                 <CustomSelect
// //                   control={control}
// //                   name="gender"
// //                   rules={{ required: "Required" }}
// //                   options={["Male", "Female", "Other"]}
// //                 />
// //                 {errors.gender && (
// //                   <p className={errClass}>{errors.gender.message}</p>
// //                 )}
// //               </div>

// //               <div>
// //                 <label className={labelClass}>{reqStar} Religion</label>
// //                 <CustomSelect
// //                   control={control}
// //                   name="religion"
// //                   rules={{ required: "Required" }}
// //                   options={["Christian", "Hindu", "Muslim", "Sikh", "Other"]}
// //                 />
// //                 {errors.religion && (
// //                   <p className={errClass}>{errors.religion.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Caste</label>
// //                 <input className={inputClass} {...register("caste")} />
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Sub-caste</label>
// //                 <input className={inputClass} {...register("subCaste")} />
// //               </div>
// //               <div>
// //                 <label className={labelClass}>{reqStar} Category</label>
// //                 <CustomSelect
// //                   control={control}
// //                   name="category"
// //                   rules={{ required: "Required" }}
// //                   options={["General", "OBC", "SC", "ST", "Other"]}
// //                 />
// //                 {errors.category && (
// //                   <p className={errClass}>{errors.category.message}</p>
// //                 )}
// //               </div>
// //             </div>

// //             <div className="pt-2">
// //               <h2 className="text-center text-teal-700 font-semibold mb-1 border-b border-slate-200 pb-3">
// //                 ⭐ Additional Information
// //               </h2>
// //               <InfoNote className="mt-3 mb-6">
// //                 All fields in this section are optional.
// //               </InfoNote>
// //               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
// //                 <div>
// //                   <label className={labelClass}>Student Aadhaar Card No.</label>
// //                   <input
// //                     className={inputClass}
// //                     inputMode="numeric"
// //                     maxLength={12}
// //                     {...register("studAadhar", {
// //                       onChange: (event) => {
// //                         event.target.value = event.target.value
// //                           .replace(/\D/g, "")
// //                           .slice(0, 12);
// //                       },
// //                       validate: (value) =>
// //                         !value ||
// //                         /^\d{12}$/.test(value) ||
// //                         "Enter a valid student Aadhaar number.",
// //                     })}
// //                   />
// //                   {errors.studAadhar && (
// //                     <p className={errClass}>{errors.studAadhar.message}</p>
// //                   )}
// //                 </div>
// //                 <div>
// //                   <label className={labelClass}>Current School and Class</label>
// //                   <input
// //                     className={inputClass}
// //                     maxLength={50}
// //                     {...register("currentSchoolClass")}
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className={labelClass}>Blood Group</label>
// //                   <CustomSelect
// //                     control={control}
// //                     name="bloodGroup"
// //                     options={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
// //                   />
// //                 </div>
// //               </div>
// //               <div className="mt-4">
// //                 <label className={labelClass}>Achievements (If Any)</label>
// //                 <textarea
// //                   rows={3}
// //                   maxLength={500}
// //                   placeholder="Any notable achievements (academic, sports, cultural, etc.)"
// //                   className={inputClass}
// //                   {...register("achievements")}
// //                 />
// //               </div>
// //             </div>

// //             <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
// //               <button
// //                 type="submit"
// //                 disabled={saving}
// //                 className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light disabled:opacity-60"
// //               >
// //                 {saving ? "Saving..." : "Save & Continue"}
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       </ApplicationStepperLayout>
// //     </ClassLayout>
// //   );
// // }

// // export default ClassStudentDetails;
// // above code is conflict when nickson pull taken for any class
// // import { useEffect, useState } from "react";
// // import { useForm } from "react-hook-form";
// // import { useLocation, useNavigate, useParams } from "react-router-dom";
// // import {
// //   saveApplicationSection,
// //   getApplicationData,
// // } from "../utils/applicationData";
// // import { getFormId, getFormIdFromResponse, saveFormId } from "../utils/formId";
// // import { getClasses, saveStudentDetails } from "../services/applicationService";
// // import { getErrorMessage } from "../services/apiHelpers";
// // import { getSessionInfo } from "../utils/session";
// // import toast from "react-hot-toast";
// // import ClassLayout from "../layouts/ClassLayout";
// // import InfoNote from "../components/InfoNote";
// // import CustomSelect from "../components/CustomSelect";
// // import ApplicationStepperLayout from "../layouts/ApplicationStepperLayout";
// // import {
// //   nameRules,
// //   dobRulesFor,
// //   getDobBounds,
// //   formatDMY,
// // } from "../utils/validators";
// // import { formatClassLabel, getClassShift } from "../utils/classLabel";

// // function ClassStudentDetails() {
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const { classId } = useParams();
// //   const [classData, setClassData] = useState(null);
// //   const [loadingClass, setLoadingClass] = useState(true);
// //   const savedData = getApplicationData(classId);

// //   const {
// //     register,
// //     handleSubmit,
// //     control,
// //     formState: { errors },
// //   } = useForm({
// //     // Additional-info fields used to be saved separately; keep showing drafts saved that way.
// //     defaultValues: {
// //       achievements: savedData.additional?.achievements || "",
// //       bloodGroup: savedData.additional?.bloodGroup || "",
// //       studAadhar: savedData.additional?.studAadhar || "",
// //       currentSchoolClass: savedData.additional?.currentSchoolClass || "",
// //       ...(savedData.student || {}),
// //     },
// //     mode: "onChange",
// //   });

// //   const [saving, setSaving] = useState(false);
// //   console.log("result data", savedData);
// //   useEffect(() => {
// //     getClasses()
// //       .then((result) => {
// //         const classList = result.data ?? result;
// //         const selectedClassType = location.state?.classType;
// //         const matchingClasses = classList.filter(
// //           (item) => String(item.class_id ?? item.id) === String(classId),
// //         );
// //         const selected =
// //           (selectedClassType !== undefined
// //             ? matchingClasses.find(
// //                 (item) =>
// //                   getClassShift(item) === String(selectedClassType).trim(),
// //               )
// //             : undefined) ?? matchingClasses[0];
// //         if (selected) {
// //           const classType = selectedClassType ?? getClassShift(selected);
// //           setClassData({
// //             label: formatClassLabel({ ...selected, type: classType }),
// //             type: classType,
// //             dobBounds: getDobBounds(selected),
// //           });
// //         }
// //       })
// //       .finally(() => setLoadingClass(false));
// //   }, [classId, location.state?.classType]);

// //   const onSubmit = async (data) => {
// //     setSaving(true);
// //     try {
// //       const payload = {
// //         first_name: data.firstName,
// //         mid_name: data.middleName,
// //         last_name: data.lastName,
// //         dob: data.dob,
// //         birth_place: data.birthPlace,
// //         mother_tongue: data.motherTongue,
// //         gender: data.gender,
// //         religion: data.religion,
// //         caste: data.caste,
// //         subcaste: data.subCaste,
// //         category: data.category,
// //         // Additional information (all optional)
// //         acheivements: data.achievements || "",
// //         blood_group: data.bloodGroup || undefined,
// //         stud_aadhar: data.studAadhar || "",
// //         current_school_class: data.currentSchoolClass || "",
// //         class_id: classId,
// //         type: classData.type,
// //         nar_id: getSessionInfo().narId,
// //       };
// //       const existingFormId = getFormId(classId);
// //       if (existingFormId) payload.form_id = existingFormId;

// //       const result = await saveStudentDetails(payload);
// //       const serverFormId = getFormIdFromResponse(result);
// //       if (!serverFormId) {
// //         throw new Error(
// //           "Student details were saved, but the server did not return a form_id.",
// //         );
// //       }

// //       saveFormId(classId, serverFormId);
// //       saveApplicationSection(classId, "student", data);
// //       toast.success("Student details saved");
// //       navigate(`/class/${classId}/application/address`);
// //     } catch (error) {
// //       toast.error(getErrorMessage(error, "Could not save student details."));
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const inputClass =
// //     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
// //   const disabledInputClass =
// //     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-100 text-slate-500";
// //   const labelClass = "block text-sm font-medium text-slate-700 mb-1";
// //   const reqStar = <span className="text-red-500">*</span>;
// //   const errClass = "text-xs text-red-600 mt-1";

// //   if (loadingClass)
// //     return (
// //       <ClassLayout>
// //         <p className="text-center text-slate-500 py-10">
// //           Loading class details...
// //         </p>
// //       </ClassLayout>
// //     );
// //   if (!classData)
// //     return (
// //       <ClassLayout>
// //         <p className="text-center text-slate-600 py-10">Class not found.</p>
// //       </ClassLayout>
// //     );

// //   return (
// //     <ClassLayout>
// //       <ApplicationStepperLayout currentStep={1}>
// //         <div className="bg-white rounded-xl shadow-sm p-6">
// //           <h2 className="text-center text-teal-700 font-semibold mb-6 border-b border-slate-200 pb-3">
// //             🎓 Student Details
// //           </h2>

// //           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
// //             <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
// //               <div>
// //                 <label className={labelClass}>{reqStar} First Name</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register("firstName", nameRules("first name", true))}
// //                 />
// //                 {errors.firstName && (
// //                   <p className={errClass}>{errors.firstName.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Middle Name</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register("middleName", nameRules("middle name"))}
// //                 />
// //                 {errors.middleName && (
// //                   <p className={errClass}>{errors.middleName.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Last Name</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register("lastName", nameRules("last name"))}
// //                 />
// //                 {errors.lastName && (
// //                   <p className={errClass}>{errors.lastName.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>{reqStar} Class</label>
// //                 <input
// //                   className={disabledInputClass}
// //                   value={classData.label}
// //                   disabled
// //                 />
// //               </div>

// //               <div>
// //                 <label className={labelClass}>{reqStar} Date of Birth</label>
// //                 <input
// //                   type="date"
// //                   min={classData.dobBounds.min}
// //                   max={classData.dobBounds.max}
// //                   className={inputClass}
// //                   {...register("dob", dobRulesFor(classData.dobBounds))}
// //                 />
// //                 <p className="text-xs text-slate-400 mt-1">
// //                   Allowed: {formatDMY(classData.dobBounds.min)} to{" "}
// //                   {formatDMY(classData.dobBounds.max)}
// //                 </p>
// //                 {errors.dob && <p className={errClass}>{errors.dob.message}</p>}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Birth Place</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register("birthPlace", nameRules("birth place"))}
// //                 />
// //                 {errors.birthPlace && (
// //                   <p className={errClass}>{errors.birthPlace.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>{reqStar} Mother Tongue</label>
// //                 <input
// //                   className={inputClass}
// //                   {...register(
// //                     "motherTongue",
// //                     nameRules("mother tongue", true),
// //                   )}
// //                 />
// //                 {errors.motherTongue && (
// //                   <p className={errClass}>{errors.motherTongue.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>{reqStar} Gender</label>
// //                 <CustomSelect
// //                   control={control}
// //                   name="gender"
// //                   rules={{ required: "Required" }}
// //                   options={["Male", "Female", "Other"]}
// //                 />
// //                 {errors.gender && (
// //                   <p className={errClass}>{errors.gender.message}</p>
// //                 )}
// //               </div>

// //               <div>
// //                 <label className={labelClass}>{reqStar} Religion</label>
// //                 <CustomSelect
// //                   control={control}
// //                   name="religion"
// //                   rules={{ required: "Required" }}
// //                   options={["Christian", "Hindu", "Muslim", "Sikh", "Other"]}
// //                 />
// //                 {errors.religion && (
// //                   <p className={errClass}>{errors.religion.message}</p>
// //                 )}
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Caste</label>
// //                 <input className={inputClass} {...register("caste")} />
// //               </div>
// //               <div>
// //                 <label className={labelClass}>Sub-caste</label>
// //                 <input className={inputClass} {...register("subCaste")} />
// //               </div>
// //               <div>
// //                 <label className={labelClass}>{reqStar} Category</label>
// //                 <CustomSelect
// //                   control={control}
// //                   name="category"
// //                   rules={{ required: "Required" }}
// //                   options={["General", "OBC", "SC", "ST", "Other"]}
// //                 />
// //                 {errors.category && (
// //                   <p className={errClass}>{errors.category.message}</p>
// //                 )}
// //               </div>
// //             </div>

// //             <div className="pt-2">
// //               <h2 className="text-center text-teal-700 font-semibold mb-1 border-b border-slate-200 pb-3">
// //                 ⭐ Additional Information
// //               </h2>
// //               <InfoNote className="mt-3 mb-6">
// //                 All fields in this section are optional.
// //               </InfoNote>
// //               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
// //                 <div>
// //                   <label className={labelClass}>Student Aadhaar Card No.</label>
// //                   <input
// //                     className={inputClass}
// //                     inputMode="numeric"
// //                     maxLength={12}
// //                     {...register("studAadhar", {
// //                       onChange: (event) => {
// //                         event.target.value = event.target.value
// //                           .replace(/\D/g, "")
// //                           .slice(0, 12);
// //                       },
// //                       validate: (value) =>
// //                         !value ||
// //                         /^\d{12}$/.test(value) ||
// //                         "Enter a valid student Aadhaar number.",
// //                     })}
// //                   />
// //                   {errors.studAadhar && (
// //                     <p className={errClass}>{errors.studAadhar.message}</p>
// //                   )}
// //                 </div>
// //                 <div>
// //                   <label className={labelClass}>Current School and Class</label>
// //                   <input
// //                     className={inputClass}
// //                     maxLength={50}
// //                     {...register("currentSchoolClass")}
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className={labelClass}>Blood Group</label>
// //                   <CustomSelect
// //                     control={control}
// //                     name="bloodGroup"
// //                     options={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
// //                   />
// //                 </div>
// //               </div>
// //               <div className="mt-4">
// //                 <label className={labelClass}>Achievements (If Any)</label>
// //                 <textarea
// //                   rows={3}
// //                   maxLength={500}
// //                   placeholder="Any notable achievements (academic, sports, cultural, etc.)"
// //                   className={inputClass}
// //                   {...register("achievements")}
// //                 />
// //               </div>
// //             </div>

// //             <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
// //               <button
// //                 type="submit"
// //                 disabled={saving}
// //                 className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light disabled:opacity-60"
// //               >
// //                 {saving ? "Saving..." : "Save & Continue"}
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       </ApplicationStepperLayout>
// //     </ClassLayout>
// //   );
// // }

// // export default ClassStudentDetails;
// // my code class bug fix any
=======
>>>>>>> develop
// import { useEffect, useMemo, useState } from "react";
// import { useForm } from "react-hook-form";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import {
//   saveApplicationSection,
//   getApplicationData,
// } from "../utils/applicationData";
// import { getFormId, getFormIdFromResponse, saveFormId } from "../utils/formId";
// import { getClasses, saveStudentDetails } from "../services/applicationService";
// import { getErrorMessage } from "../services/apiHelpers";
// import { getSessionInfo } from "../utils/session";
// import toast from "react-hot-toast";
// import ClassLayout from "../layouts/ClassLayout";
// import InfoNote from "../components/InfoNote";
// import CustomSelect from "../components/CustomSelect";
// import ApplicationStepperLayout from "../layouts/ApplicationStepperLayout";
// import {
//   nameRules,
//   dobRulesFor,
//   getDobBounds,
//   formatDMY,
// } from "../utils/validators";
// import { formatClassLabel, getClassShift } from "../utils/classLabel";

// const DUPLICATE_CHILD_MESSAGE =
<<<<<<< HEAD
//   "An admission form has already been submitted for this child.";
=======
//   "Admission form is already filled for this child.";

>>>>>>> develop
// const normalizeShift = (val) =>
//   val === null || val === undefined ? "" : String(val).trim();

// const normalizeName = (val) =>
//   String(val ?? "")
//     .trim()
//     .replace(/\s+/g, " ")
//     .toLowerCase();

// const getStoredExistingForms = (narId) => {
//   if (!narId) return [];
//   try {
//     const raw = sessionStorage.getItem(`existing_admission_forms_${narId}`);
//     const parsed = raw ? JSON.parse(raw) : [];
//     return Array.isArray(parsed) ? parsed : [];
//   } catch {
//     return [];
//   }
// };

// function ClassStudentDetails() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { classId } = useParams();
//   const { narId } = getSessionInfo();

//   const [classData, setClassData] = useState(null);
//   const [loadingClass, setLoadingClass] = useState(true);

//   const savedData = getApplicationData(classId);
//   const existingFormId = getFormId(classId);

//   const {
//     register,
//     handleSubmit,
//     control,
//     watch,
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       achievements: savedData.additional?.achievements || "",
//       bloodGroup: savedData.additional?.bloodGroup || "",
//       studAadhar: savedData.additional?.studAadhar || "",
//       currentSchoolClass: savedData.additional?.currentSchoolClass || "",
//       ...(savedData.student || {}),
//     },
//     mode: "onChange",
//   });

//   const [saving, setSaving] = useState(false);

//   const watchedFirstName = watch("firstName");

//   const existingForms = useMemo(() => {
//     const fromState = location.state?.existingForms;
//     if (Array.isArray(fromState) && fromState.length > 0) return fromState;
//     return getStoredExistingForms(narId);
//   }, [location.state?.existingForms, narId]);

//   const isDuplicateChild = useMemo(() => {
//     const enteredFirstName = normalizeName(watchedFirstName);
//     if (!enteredFirstName || !classData) return false;

<<<<<<< HEAD
//     const currentShift = normalizeShift(classData.type).toLowerCase();

=======
>>>>>>> develop
//     return existingForms.some((form) => {
//       if (
//         existingFormId &&
//         form.form_id &&
//         String(form.form_id) === String(existingFormId)
//       ) {
//         return false;
//       }

//       const sameClass = String(form.class_id) === String(classId);
//       if (!sameClass) return false;

<<<<<<< HEAD
//       const formShift = normalizeShift(form.type).toLowerCase();
//       const shiftMatches =
//         !currentShift || !formShift || currentShift === formShift;

//       const sameFirstName = normalizeName(form.first_name) === enteredFirstName;
//       return shiftMatches && sameFirstName;
=======
//       return normalizeName(form.first_name) === enteredFirstName;
>>>>>>> develop
//     });
//   }, [watchedFirstName, classData, existingForms, existingFormId, classId]);

//   useEffect(() => {
//     setLoadingClass(true);
//     getClasses()
//       .then((result) => {
//         const rawList = Array.isArray(result)
//           ? result
//           : Array.isArray(result?.data)
//             ? result.data
//             : Array.isArray(result?.data?.data)
//               ? result.data.data
//               : [];
//         const stateClassType = normalizeShift(location.state?.classType);
//         const storedClassType = normalizeShift(
//           sessionStorage.getItem(`admission_class_type_${classId}`),
//         );
//         const requestedClassType = stateClassType || storedClassType;
//         if (requestedClassType) {
//           sessionStorage.setItem(
//             `admission_class_type_${classId}`,
//             requestedClassType,
//           );
//         }
//         const matchingClasses = rawList.filter(
//           (item) => String(item.class_id ?? item.id) === String(classId),
//         );
//         const matchedByShift = requestedClassType
//           ? matchingClasses.find(
//               (item) =>
//                 normalizeShift(getClassShift(item)) === requestedClassType,
//             )
//           : undefined;
//         const selected = matchedByShift ?? matchingClasses[0];
//         if (selected) {
//           const resolvedType = matchedByShift
//             ? requestedClassType
//             : normalizeShift(getClassShift(selected)) || requestedClassType;
//           setClassData({
//             label: formatClassLabel({ ...selected, type: resolvedType }),
//             type: resolvedType,
//             dobBounds: getDobBounds(selected),
//           });
//         } else {
//           setClassData(null);
//         }
//       })
//       .finally(() => setLoadingClass(false));
//   }, [classId, location.state?.classType]);

//   const onSubmit = async (data) => {
//     if (isDuplicateChild) {
//       toast.error(DUPLICATE_CHILD_MESSAGE, { id: "duplicate-child-form" });
//       return;
//     }

//     setSaving(true);
//     try {
//       const payload = {
//         first_name: data.firstName,
//         mid_name: data.middleName,
//         last_name: data.lastName,
//         dob: data.dob,
//         birth_place: data.birthPlace,
//         mother_tongue: data.motherTongue,
//         gender: data.gender,
//         religion: data.religion,
//         caste: data.caste,
//         subcaste: data.subCaste,
//         category: data.category,
//         acheivements: data.achievements || "",
//         blood_group: data.bloodGroup || undefined,
//         stud_aadhar: data.studAadhar || "",
//         current_school_class: data.currentSchoolClass || "",
//         class_id: classId,
//         type: classData.type,
//         nar_id: narId,
//       };
//       if (existingFormId) payload.form_id = existingFormId;
//       const result = await saveStudentDetails(payload);
//       const serverFormId = getFormIdFromResponse(result);
//       if (!serverFormId) {
//         throw new Error(
//           "Student details were saved, but the server did not return a form_id.",
//         );
//       }
//       saveFormId(classId, serverFormId);
//       saveApplicationSection(classId, "student", data);
//       toast.success("Student details saved");
//       navigate(`/class/${classId}/application/address`);
//     } catch (error) {
//       toast.error(getErrorMessage(error, "Could not save student details."));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const inputClass =
//     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
//   const disabledInputClass =
//     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-100 text-slate-500";
//   const labelClass = "block text-sm font-medium text-slate-700 mb-1";
//   const reqStar = <span className="text-red-500">*</span>;
//   const errClass = "text-xs text-red-600 mt-1";

//   if (loadingClass)
//     return (
//       <ClassLayout>
//         <p className="text-center text-slate-500 py-10">
//           Loading class details...
//         </p>
//       </ClassLayout>
//     );
//   if (!classData)
//     return (
//       <ClassLayout>
//         <p className="text-center text-slate-600 py-10">Class not found.</p>
//       </ClassLayout>
//     );

//   return (
//     <ClassLayout>
//       <ApplicationStepperLayout currentStep={1}>
//         <div className="bg-white rounded-xl shadow-sm p-6">
//           <h2 className="text-center text-teal-700 font-semibold mb-6 border-b border-slate-200 pb-3">
//             🎓 Student Details
//           </h2>
//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//             {isDuplicateChild && (
//               <div
//                 role="alert"
//                 className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
//               >
//                 {DUPLICATE_CHILD_MESSAGE}
//               </div>
//             )}

//             <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
//               <div>
//                 <label className={labelClass}>{reqStar} First Name</label>
//                 <input
//                   className={inputClass}
//                   {...register("firstName", nameRules("first name", true))}
//                 />
//                 {errors.firstName && (
//                   <p className={errClass}>{errors.firstName.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>Middle Name</label>
//                 <input
//                   className={inputClass}
//                   {...register("middleName", nameRules("middle name"))}
//                 />
//                 {errors.middleName && (
//                   <p className={errClass}>{errors.middleName.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>Last Name</label>
//                 <input
//                   className={inputClass}
//                   {...register("lastName", nameRules("last name"))}
//                 />
//                 {errors.lastName && (
//                   <p className={errClass}>{errors.lastName.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Class</label>
//                 <input
//                   className={disabledInputClass}
//                   value={classData.label}
//                   disabled
//                 />
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Date of Birth</label>
//                 <input
//                   type="date"
//                   min={classData.dobBounds.min}
//                   max={classData.dobBounds.max}
//                   className={inputClass}
//                   {...register("dob", dobRulesFor(classData.dobBounds))}
//                 />
//                 <p className="text-xs text-slate-400 mt-1">
//                   Allowed: {formatDMY(classData.dobBounds.min)} to{" "}
//                   {formatDMY(classData.dobBounds.max)}
//                 </p>
//                 {errors.dob && <p className={errClass}>{errors.dob.message}</p>}
//               </div>
//               <div>
//                 <label className={labelClass}>Birth Place</label>
//                 <input
//                   className={inputClass}
//                   {...register("birthPlace", nameRules("birth place"))}
//                 />
//                 {errors.birthPlace && (
//                   <p className={errClass}>{errors.birthPlace.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Mother Tongue</label>
//                 <input
//                   className={inputClass}
//                   {...register(
//                     "motherTongue",
//                     nameRules("mother tongue", true),
//                   )}
//                 />
//                 {errors.motherTongue && (
//                   <p className={errClass}>{errors.motherTongue.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Gender</label>
//                 <CustomSelect
//                   control={control}
//                   name="gender"
//                   rules={{ required: "Required" }}
//                   options={["Male", "Female", "Other"]}
//                 />
//                 {errors.gender && (
//                   <p className={errClass}>{errors.gender.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Religion</label>
//                 <CustomSelect
//                   control={control}
//                   name="religion"
//                   rules={{ required: "Required" }}
//                   options={["Christian", "Hindu", "Muslim", "Sikh", "Other"]}
//                 />
//                 {errors.religion && (
//                   <p className={errClass}>{errors.religion.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>Caste</label>
//                 <input className={inputClass} {...register("caste")} />
//               </div>
//               <div>
//                 <label className={labelClass}>Sub-caste</label>
//                 <input className={inputClass} {...register("subCaste")} />
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Category</label>
//                 <CustomSelect
//                   control={control}
//                   name="category"
//                   rules={{ required: "Required" }}
//                   options={["General", "OBC", "SC", "ST", "Other"]}
//                 />
//                 {errors.category && (
//                   <p className={errClass}>{errors.category.message}</p>
//                 )}
//               </div>
//             </div>

//             <div className="pt-2">
//               <h2 className="text-center text-teal-700 font-semibold mb-1 border-b border-slate-200 pb-3">
//                 ⭐ Additional Information
//               </h2>
//               <InfoNote className="mt-3 mb-6">
//                 All fields in this section are optional.
//               </InfoNote>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className={labelClass}>Student Aadhaar Card No.</label>
//                   <input
//                     className={inputClass}
//                     inputMode="numeric"
//                     maxLength={12}
//                     {...register("studAadhar", {
//                       onChange: (event) => {
//                         event.target.value = event.target.value
//                           .replace(/\D/g, "")
//                           .slice(0, 12);
//                       },
//                       validate: (value) =>
//                         !value ||
//                         /^\d{12}$/.test(value) ||
//                         "Enter a valid student Aadhaar number.",
//                     })}
//                   />
//                   {errors.studAadhar && (
//                     <p className={errClass}>{errors.studAadhar.message}</p>
//                   )}
//                 </div>
//                 <div>
//                   <label className={labelClass}>Current School and Class</label>
//                   <input
//                     className={inputClass}
//                     maxLength={50}
//                     {...register("currentSchoolClass")}
//                   />
//                 </div>
//                 <div>
//                   <label className={labelClass}>Blood Group</label>
//                   <CustomSelect
//                     control={control}
//                     name="bloodGroup"
//                     options={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
//                   />
//                 </div>
//               </div>
//               <div className="mt-4">
//                 <label className={labelClass}>Achievements (If Any)</label>
//                 <textarea
//                   rows={3}
//                   maxLength={500}
//                   placeholder="Any notable achievements (academic, sports, cultural, etc.)"
//                   className={inputClass}
//                   {...register("achievements")}
//                 />
//               </div>
//             </div>

//             <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
//               <button
//                 type="submit"
//                 disabled={saving || isDuplicateChild}
//                 className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light disabled:opacity-60 disabled:cursor-not-allowed"
//               >
//                 {saving ? "Saving..." : "Save & Continue"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </ApplicationStepperLayout>
//     </ClassLayout>
//   );
// }

// export default ClassStudentDetails;
<<<<<<< HEAD
// upper bala  work correct kar rhaa hai bs class and type ke liye work kar rhe hai
import { useEffect, useMemo, useState } from "react";
=======
// upper bala work proper kar rhaa hai bs niche bale mai apan ne anquiry mai button dia hai fill admiision form or rediect kia hai usse direclty admisin form pr prefill karke ok
import { useEffect, useMemo, useRef, useState } from "react";
>>>>>>> develop
import { useForm } from "react-hook-form";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  saveApplicationSection,
  getApplicationData,
} from "../utils/applicationData";
import { getFormId, getFormIdFromResponse, saveFormId } from "../utils/formId";
import {
  getClasses,
  getAdmissionClassTypes,
  listOnlineForms,
  saveStudentDetails,
} from "../services/applicationService";
import { getErrorMessage } from "../services/apiHelpers";
import { getSessionInfo } from "../utils/session";
import toast from "react-hot-toast";
import ClassLayout from "../layouts/ClassLayout";
import InfoNote from "../components/InfoNote";
import CustomSelect from "../components/CustomSelect";
import ApplicationStepperLayout from "../layouts/ApplicationStepperLayout";
import {
  nameRules,
  dobRulesFor,
  getDobBounds,
  formatDMY,
} from "../utils/validators";
import { formatClassLabel, getClassShift } from "../utils/classLabel";

const DUPLICATE_CHILD_MESSAGE =
  "Admission form is already filled for this child.";

const normalizeShift = (val) =>
  val === null || val === undefined ? "" : String(val).trim().toLowerCase();

const normalizeName = (val) =>
  String(val ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();

const normalizeClassKey = (val) =>
  normalizeName(val)
    .replace(/\s*\([^)]*\)\s*$/, "")
    .trim();

const unwrapForms = (value, depth = 0) => {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "object" || depth > 4) return null;
  for (const key of ["data", "forms", "online_forms", "results", "items"]) {
    const result = unwrapForms(value[key], depth + 1);
    if (result) return result;
  }
  return null;
};

const parseClassTypesResponse = (raw) => {
  if (!raw) return [];
  const payload = raw?.data?.data ?? raw?.data ?? raw;
  const list = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.types)
      ? payload.types
      : Array.isArray(payload?.class_types)
        ? payload.class_types
        : [];
  const values = list
    .map((item) => {
      if (typeof item === "string" || typeof item === "number") {
        return String(item).trim();
      }
      if (item && typeof item === "object") {
        return String(
          item.type ??
            item.shift ??
            item.class_type ??
            item.name ??
            item.label ??
            "",
        ).trim();
      }
      return "";
    })
    .filter(Boolean);
  return Array.from(new Set(values));
};

const normalizeDateInput = (val) => {
  if (!val) return "";
  const str = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
  const dmy = str.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
  if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
  return "";
};

const getStoredExistingForms = (narId) => {
  if (!narId) return [];
  try {
    const raw = sessionStorage.getItem(`existing_admission_forms_${narId}`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const getStoredEnquiry = (classId) => {
  if (!classId) return null;
  try {
    const raw = sessionStorage.getItem(`prefill_enquiry_${classId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const EMPTY_FORM_VALUES = {
  firstName: "",
  middleName: "",
  lastName: "",
  shift: "",
  dob: "",
  birthPlace: "",
  motherTongue: "",
  gender: "",
  religion: "",
  caste: "",
  subCaste: "",
  category: "",
  studAadhar: "",
  currentSchoolClass: "",
  bloodGroup: "",
  achievements: "",
};

const mapValues = (enquiry, savedData, initialShift = "") => {
  const e = enquiry || {};
  const student = savedData?.student || {};
  const additional = savedData?.additional || {};

  const splitFullName = String(e.student_name ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const firstName =
    student.firstName || e.first_name || e.firstName || splitFullName[0] || "";
  const middleName =
    student.middleName ||
    e.middle_name ||
    e.mid_name ||
    e.middleName ||
    (splitFullName.length > 2 ? splitFullName.slice(1, -1).join(" ") : "") ||
    "";
  const lastName =
    student.lastName ||
    e.last_name ||
    e.lastName ||
    (splitFullName.length > 1 ? splitFullName[splitFullName.length - 1] : "") ||
    "";

  return {
    ...EMPTY_FORM_VALUES,
    firstName,
    middleName,
    lastName,
    shift: student.shift || String(initialShift ?? "").trim() || "",
    dob:
      student.dob ||
      normalizeDateInput(e.dob ?? e.date_of_birth ?? e.birth_date) ||
      "",
    birthPlace: student.birthPlace || e.birth_place || e.birthPlace || "",
    motherTongue:
      student.motherTongue || e.mother_tongue || e.motherTongue || "",
    gender: student.gender || e.gender || "",
    religion: student.religion || e.religion || "",
    caste: student.caste || e.caste || "",
    subCaste: student.subCaste || e.subcaste || e.sub_caste || "",
    category: student.category || e.category || "",
    studAadhar:
      additional.studAadhar || e.stud_aadhar || e.aadhar_no || e.aadhaar || "",
    currentSchoolClass:
      additional.currentSchoolClass ||
      e.current_school_class ||
      e.previous_school ||
      "",
    bloodGroup: additional.bloodGroup || e.blood_group || e.bloodGroup || "",
    achievements:
      additional.achievements || e.acheivements || e.achievements || "",
  };
};

function ClassStudentDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { classId } = useParams();
  const { narId } = getSessionInfo();

  const isFromEnquiry = Boolean(location.state?.fromEnquiry);

  const [classData, setClassData] = useState(null);
  const [shiftOptions, setShiftOptions] = useState([]);
  const [loadingClass, setLoadingClass] = useState(true);
  const [saving, setSaving] = useState(false);
  const [remoteForms, setRemoteForms] = useState([]);
  const [classNamesById, setClassNamesById] = useState({});
  const [formsStatus, setFormsStatus] = useState("loading");
  const [formsRetry, setFormsRetry] = useState(0);

  const existingFormId = getFormId(classId);

  const enquiryData = useMemo(() => {
    if (!isFromEnquiry) return null;
    return location.state?.enquiry || getStoredEnquiry(classId);
  }, [isFromEnquiry, location.state?.enquiry, classId]);

  const shouldShowShiftDropdown = isFromEnquiry && shiftOptions.length > 0;

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: EMPTY_FORM_VALUES,
    mode: "onChange",
  });

  const initializedKeyRef = useRef("");
  useEffect(() => {
    const initKey = `${classId ?? ""}::${isFromEnquiry ? "enquiry" : "normal"}`;
    if (initializedKeyRef.current === initKey) return;
    initializedKeyRef.current = initKey;

    const savedData = getApplicationData(classId);
    const nextValues = isFromEnquiry
      ? mapValues(enquiryData, savedData, "")
      : mapValues(null, savedData, "");

    reset(nextValues);
  }, [classId, isFromEnquiry, enquiryData, reset]);

  // Always refresh existing forms from API as a reliable fallback for both flows
  useEffect(() => {
    if (!narId) {
      setFormsStatus("error");
      return;
    }
    let active = true;
    setFormsStatus("loading");

    listOnlineForms({ nar_id: narId })
      .then((res) => {
        if (!active) return;
        const list = unwrapForms(res);
        if (!list) throw new Error("Unexpected applications response");
        setRemoteForms(list);
        setFormsStatus("ready");
      })
      .catch(() => {
        if (active) setFormsStatus("error");
      });

    return () => {
      active = false;
    };
  }, [narId, formsRetry]);

  const watchedFirstName = watch("firstName");
  const watchedShift = watch("shift");

  const existingForms = useMemo(() => {
    const fromState = Array.isArray(location.state?.existingForms)
      ? location.state.existingForms
      : [];
    const fromSession = getStoredExistingForms(narId);
    const merged = new Map();
    [...fromSession, ...fromState, ...remoteForms].forEach((item, idx) => {
      if (!item || typeof item !== "object") return;
      const key =
        item.form_id != null ? String(item.form_id) : `unknown-${idx}`;
      const previous = merged.get(key) || {};
      const present = Object.fromEntries(
        Object.entries(item).filter(
          ([, value]) => value != null && value !== "",
        ),
      );
      merged.set(key, { ...previous, ...present });
    });
    return [...merged.values()];
  }, [location.state?.existingForms, narId, remoteForms]);

  // Unified duplicate check: works identically whether coming from Instructions or Enquiry
  const isDuplicateChild = useMemo(() => {
    const enteredFirstName = normalizeName(watchedFirstName);
    if (!enteredFirstName || !classData) return false;

<<<<<<< HEAD
=======
    const targetClassId = String(classId ?? "").trim();
    const targetClassKey = normalizeClassKey(
      classData.className || classData.label,
    );

>>>>>>> develop
    return existingForms.some((form) => {
      if (
        existingFormId &&
        form.form_id &&
        String(form.form_id) === String(existingFormId)
      ) {
        return false;
      }

      const formClassId = String(form.class_id ?? form.classId ?? "").trim();
      const formClassKey = normalizeClassKey(
        form.class_name || form.class || classNamesById[formClassId] || "",
      );

      const sameClass =
        (formClassId && targetClassId && formClassId === targetClassId) ||
        (targetClassKey && formClassKey && targetClassKey === formClassKey);

      if (!sameClass) return false;

<<<<<<< HEAD
      return normalizeName(form.first_name) === enteredFirstName;
=======
      const formFirstName = normalizeName(form.first_name ?? form.firstName);
      return Boolean(formFirstName && formFirstName === enteredFirstName);
>>>>>>> develop
    });
  }, [
    watchedFirstName,
    classData,
    existingForms,
    existingFormId,
    classId,
    classNamesById,
  ]);

  useEffect(() => {
    let active = true;
    setLoadingClass(true);

    getClasses()
      .then(async (result) => {
        if (!active) return;

        const findClassList = (value, depth = 0) => {
          if (Array.isArray(value)) return value;
          if (!value || typeof value !== "object" || depth > 4) return [];
          for (const key of ["data", "classes", "results", "items"]) {
            const list = findClassList(value[key], depth + 1);
            if (list.length) return list;
          }
          return [];
        };
        const rawList = findClassList(result);
        const classNames = {};
        rawList.forEach((item) => {
          const name = item.class_name ?? item.name ?? item.class ?? item.label;
          if (!name) return;
          [item.class_id, item.id].forEach((id) => {
            if (id != null) classNames[String(id).trim()] = name;
          });
        });
        setClassNamesById(classNames);

        const stateClassType = normalizeShift(location.state?.classType);
        const storedClassType = normalizeShift(
          sessionStorage.getItem(`admission_class_type_${classId}`),
        );
        const requestedClassType = isFromEnquiry
          ? stateClassType
          : stateClassType || storedClassType;

        const targetClassId = String(classId ?? "").trim();
        let matchingClasses = rawList.filter((item) =>
          [item.class_id, item.id].some(
            (id) => id != null && String(id).trim() === targetClassId,
          ),
        );

        const enquiryClassHint = String(
          enquiryData?.class ?? enquiryData?.class_name ?? "",
        )
          .trim()
          .toLowerCase();

        if (matchingClasses.length === 0 && enquiryClassHint) {
          matchingClasses = rawList.filter((item) => {
            const candidates = [
              item.class_name,
              item.name,
              item.class,
              item.class_code,
              item.code,
            ]
              .filter(Boolean)
              .map((v) => String(v).trim().toLowerCase());
            return (
              candidates.includes(enquiryClassHint) ||
              candidates.includes(`class ${enquiryClassHint}`)
            );
          });
        }

        const matchedByShift = requestedClassType
          ? matchingClasses.find(
              (item) =>
                normalizeShift(getClassShift(item)) === requestedClassType,
            )
          : undefined;

        const enquiryClass =
          isFromEnquiry &&
          String(enquiryData?.class_id ?? enquiryData?.classId ?? "") ===
            targetClassId &&
          (enquiryData?.class_name || enquiryData?.class)
            ? {
                ...enquiryData,
                class_name: enquiryData.class_name || enquiryData.class,
              }
            : null;

        const selected = matchedByShift ?? matchingClasses[0] ?? enquiryClass;

        if (!selected) {
          setClassData(null);
          setShiftOptions([]);
          return;
        }

        const resolvedType = matchedByShift
          ? requestedClassType
          : normalizeShift(getClassShift(selected)) || requestedClassType;

        const classNameForTypes =
          selected.class_name ??
          selected.name ??
          selected.class ??
          selected.label ??
          enquiryData?.class ??
          enquiryData?.class_name ??
          "";

        let dobBounds;
        try {
          dobBounds = getDobBounds(selected);
        } catch (error) {
          console.error("[ClassStudentDetails] Invalid date bounds:", error);
          toast.error(
            "Could not load the date of birth limits for this class.",
          );
          return;
        }

        setClassData({
          label: formatClassLabel({ ...selected, type: resolvedType }),
          className: classNameForTypes,
          type: resolvedType,
          dobBounds,
        });

        if (isFromEnquiry && classNameForTypes) {
          try {
            const typesRes = await getAdmissionClassTypes(classNameForTypes);
            if (!active) return;
            const parsedTypes = parseClassTypesResponse(typesRes);
            setShiftOptions(parsedTypes);

            if (parsedTypes.length > 0) {
              const savedShift = String(
                getApplicationData(classId)?.student?.shift ?? "",
              ).trim();
              const defaultShift =
                savedShift &&
                parsedTypes.some(
                  (t) => normalizeShift(t) === normalizeShift(savedShift),
                )
                  ? savedShift
                  : "";
              setValue("shift", defaultShift, { shouldValidate: false });
            } else {
              setValue("shift", "", { shouldValidate: false });
            }
          } catch {
            if (!active) return;
            setShiftOptions([]);
            setValue("shift", "", { shouldValidate: false });
          }
        } else {
          setShiftOptions([]);
        }
      })
      .catch((err) => {
        if (!active) return;
        console.error("[ClassStudentDetails] getClasses failed:", err);
        toast.error(getErrorMessage(err, "Could not load class details."));
        setClassData(null);
      })
      .finally(() => {
        if (active) setLoadingClass(false);
      });

    return () => {
      active = false;
    };
  }, [
    classId,
    isFromEnquiry,
    enquiryData?.class,
    enquiryData?.class_name,
    location.state?.classType,
    setValue,
  ]);

  useEffect(() => {
    if (shouldShowShiftDropdown && watchedShift) {
      sessionStorage.setItem(`admission_class_type_${classId}`, watchedShift);
    }
  }, [shouldShowShiftDropdown, watchedShift, classId]);

  const onSubmit = async (data) => {
    if (formsStatus !== "ready") {
      toast.error("Could not verify existing applications. Please retry.");
      return;
    }
    if (isDuplicateChild) {
      toast.error(DUPLICATE_CHILD_MESSAGE, { id: "duplicate-child-form" });
      return;
    }

    const finalShift = shouldShowShiftDropdown
      ? String(data.shift ?? "").trim()
      : classData.type;

    setSaving(true);
    try {
      const payload = {
        first_name: data.firstName,
        mid_name: data.middleName,
        last_name: data.lastName,
        dob: data.dob,
        birth_place: data.birthPlace,
        mother_tongue: data.motherTongue,
        gender: data.gender,
        religion: data.religion,
        caste: data.caste,
        subcaste: data.subCaste,
        category: data.category,
        acheivements: data.achievements || "",
        blood_group: data.bloodGroup || undefined,
        stud_aadhar: data.studAadhar || "",
        current_school_class: data.currentSchoolClass || "",
        class_id: classId,
        type: finalShift,
        nar_id: narId,
      };
      if (existingFormId) payload.form_id = existingFormId;

      const result = await saveStudentDetails(payload);
      const serverFormId = getFormIdFromResponse(result);
      if (!serverFormId) {
        throw new Error(
          "Student details were saved, but the server did not return a form_id.",
        );
      }
      saveFormId(classId, serverFormId);
      saveApplicationSection(classId, "student", {
        ...data,
        shift: finalShift,
      });
      sessionStorage.removeItem(`prefill_enquiry_${classId}`);
      toast.success("Student details saved");
      navigate(`/class/${classId}/application/address`);
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not save student details."));
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
  const disabledInputClass =
    "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-100 text-slate-500";
  const labelClass = "block text-sm font-medium text-slate-700 mb-1";
  const reqStar = <span className="text-red-500">*</span>;
  const errClass = "text-xs text-red-600 mt-1";

  if (loadingClass)
    return (
      <ClassLayout>
        <p className="text-center text-slate-500 py-10">
          Loading class details...
        </p>
      </ClassLayout>
    );
  if (!classData)
    return (
      <ClassLayout>
        <p className="text-center text-slate-600 py-10">Class not found.</p>
      </ClassLayout>
    );

  return (
    <ClassLayout>
      <ApplicationStepperLayout currentStep={1}>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-center text-teal-700 font-semibold mb-6 border-b border-slate-200 pb-3">
            🎓 Student Details
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {formsStatus === "error" && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                Could not check existing applications.{" "}
                <button
                  type="button"
                  className="underline font-semibold"
                  onClick={() => setFormsRetry((count) => count + 1)}
                >
                  Retry
                </button>
              </div>
            )}
            {isDuplicateChild && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                {DUPLICATE_CHILD_MESSAGE}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>{reqStar} First Name</label>
                <input
                  className={inputClass}
                  {...register("firstName", nameRules("first name", true))}
                />
                {errors.firstName && (
                  <p className={errClass}>{errors.firstName.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Middle Name</label>
                <input
                  className={inputClass}
                  {...register("middleName", nameRules("middle name"))}
                />
                {errors.middleName && (
                  <p className={errClass}>{errors.middleName.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Last Name</label>
                <input
                  className={inputClass}
                  {...register("lastName", nameRules("last name"))}
                />
                {errors.lastName && (
                  <p className={errClass}>{errors.lastName.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>{reqStar} Class</label>
                <input
                  className={disabledInputClass}
                  value={
                    isFromEnquiry
                      ? formatClassLabel({
                          class_name: classData.className,
                          type: shouldShowShiftDropdown ? watchedShift : "",
                        })
                      : classData.label
                  }
                  disabled
                />
              </div>

              {shouldShowShiftDropdown && (
                <div>
                  <label className={labelClass}>{reqStar} Shift</label>
                  <CustomSelect
                    control={control}
                    name="shift"
                    rules={{ required: "Required" }}
                    options={shiftOptions}
                  />
                  {errors.shift && (
                    <p className={errClass}>{errors.shift.message}</p>
                  )}
                </div>
              )}

              <div>
                <label className={labelClass}>{reqStar} Date of Birth</label>
                <input
                  type="date"
                  min={classData.dobBounds.min}
                  max={classData.dobBounds.max}
                  className={inputClass}
                  {...register("dob", dobRulesFor(classData.dobBounds))}
                />
                <p className="text-xs text-slate-400 mt-1">
                  Allowed: {formatDMY(classData.dobBounds.min)} to{" "}
                  {formatDMY(classData.dobBounds.max)}
                </p>
                {errors.dob && <p className={errClass}>{errors.dob.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Birth Place</label>
                <input
                  className={inputClass}
                  {...register("birthPlace", nameRules("birth place"))}
                />
                {errors.birthPlace && (
                  <p className={errClass}>{errors.birthPlace.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>{reqStar} Mother Tongue</label>
                <input
                  className={inputClass}
                  {...register(
                    "motherTongue",
                    nameRules("mother tongue", true),
                  )}
                />
                {errors.motherTongue && (
                  <p className={errClass}>{errors.motherTongue.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>{reqStar} Gender</label>
                <CustomSelect
                  control={control}
                  name="gender"
                  rules={{ required: "Required" }}
                  options={["Male", "Female", "Other"]}
                />
                {errors.gender && (
                  <p className={errClass}>{errors.gender.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>{reqStar} Religion</label>
                <CustomSelect
                  control={control}
                  name="religion"
                  rules={{ required: "Required" }}
                  options={["Christian", "Hindu", "Muslim", "Sikh", "Other"]}
                />
                {errors.religion && (
                  <p className={errClass}>{errors.religion.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Caste</label>
                <input className={inputClass} {...register("caste")} />
              </div>
              <div>
                <label className={labelClass}>Sub-caste</label>
                <input className={inputClass} {...register("subCaste")} />
              </div>
              <div>
                <label className={labelClass}>{reqStar} Category</label>
                <CustomSelect
                  control={control}
                  name="category"
                  rules={{ required: "Required" }}
                  options={["General", "OBC", "SC", "ST", "Other"]}
                />
                {errors.category && (
                  <p className={errClass}>{errors.category.message}</p>
                )}
              </div>
            </div>

            <div className="pt-2">
              <h2 className="text-center text-teal-700 font-semibold mb-1 border-b border-slate-200 pb-3">
                ⭐ Additional Information
              </h2>
              <InfoNote className="mt-3 mb-6">
                All fields in this section are optional.
              </InfoNote>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Student Aadhaar Card No.</label>
                  <input
                    className={inputClass}
                    inputMode="numeric"
                    maxLength={12}
                    {...register("studAadhar", {
                      onChange: (event) => {
                        event.target.value = event.target.value
                          .replace(/\D/g, "")
                          .slice(0, 12);
                      },
                      validate: (value) =>
                        !value ||
                        /^\d{12}$/.test(value) ||
                        "Enter a valid student Aadhaar number.",
                    })}
                  />
                  {errors.studAadhar && (
                    <p className={errClass}>{errors.studAadhar.message}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Current School and Class</label>
                  <input
                    className={inputClass}
                    maxLength={50}
                    {...register("currentSchoolClass")}
                  />
                </div>
                <div>
                  <label className={labelClass}>Blood Group</label>
                  <CustomSelect
                    control={control}
                    name="bloodGroup"
                    options={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className={labelClass}>Achievements (If Any)</label>
                <textarea
                  rows={3}
                  maxLength={500}
                  placeholder="Any notable achievements (academic, sports, cultural, etc.)"
                  className={inputClass}
                  {...register("achievements")}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                type="submit"
                disabled={saving || isDuplicateChild || formsStatus !== "ready"}
                className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {saving ? "Saving..." : "Save & Continue"}
              </button>
            </div>
          </form>
        </div>
      </ApplicationStepperLayout>
    </ClassLayout>
  );
}

export default ClassStudentDetails;
<<<<<<< HEAD
=======
// import { useEffect, useMemo, useState } from "react";
// import { useForm } from "react-hook-form";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import {
//   saveApplicationSection,
//   getApplicationData,
// } from "../utils/applicationData";
// import { getFormId, getFormIdFromResponse, saveFormId } from "../utils/formId";
// import { getClasses, saveStudentDetails } from "../services/applicationService";
// import { getErrorMessage } from "../services/apiHelpers";
// import { getSessionInfo } from "../utils/session";
// import toast from "react-hot-toast";
// import ClassLayout from "../layouts/ClassLayout";
// import InfoNote from "../components/InfoNote";
// import CustomSelect from "../components/CustomSelect";
// import ApplicationStepperLayout from "../layouts/ApplicationStepperLayout";
// import {
//   nameRules,
//   dobRulesFor,
//   getDobBounds,
//   formatDMY,
// } from "../utils/validators";
// import { formatClassLabel, getClassShift } from "../utils/classLabel";

// const DUPLICATE_CHILD_MESSAGE =
//   "Admission form is already filled for this child.";

// const normalizeShift = (val) =>
//   val === null || val === undefined ? "" : String(val).trim();

// const normalizeName = (val) =>
//   String(val ?? "")
//     .trim()
//     .replace(/\s+/g, " ")
//     .toLowerCase();

// const normalizeDateInput = (val) => {
//   if (!val) return "";
//   const str = String(val).trim();
//   if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
//   const dmy = str.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
//   if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
//   return "";
// };

// const getStoredExistingForms = (narId) => {
//   if (!narId) return [];
//   try {
//     const raw = sessionStorage.getItem(`existing_admission_forms_${narId}`);
//     const parsed = raw ? JSON.parse(raw) : [];
//     return Array.isArray(parsed) ? parsed : [];
//   } catch {
//     return [];
//   }
// };

// const getStoredEnquiry = (classId) => {
//   if (!classId) return null;
//   try {
//     const raw = sessionStorage.getItem(`prefill_enquiry_${classId}`);
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// };

// const mapEnquiryToFormValues = (enquiry, savedData) => {
//   const e = enquiry || {};
//   const student = savedData?.student || {};
//   const additional = savedData?.additional || {};

//   const splitFullName = String(e.student_name ?? "")
//     .trim()
//     .split(/\s+/)
//     .filter(Boolean);

//   const firstName =
//     student.firstName || e.first_name || e.firstName || splitFullName[0] || "";
//   const middleName =
//     student.middleName ||
//     e.middle_name ||
//     e.mid_name ||
//     e.middleName ||
//     (splitFullName.length > 2 ? splitFullName.slice(1, -1).join(" ") : "") ||
//     "";
//   const lastName =
//     student.lastName ||
//     e.last_name ||
//     e.lastName ||
//     (splitFullName.length > 1 ? splitFullName[splitFullName.length - 1] : "") ||
//     "";

//   return {
//     firstName,
//     middleName,
//     lastName,
//     dob:
//       student.dob ||
//       normalizeDateInput(e.dob ?? e.date_of_birth ?? e.birth_date) ||
//       "",
//     birthPlace: student.birthPlace || e.birth_place || e.birthPlace || "",
//     motherTongue:
//       student.motherTongue || e.mother_tongue || e.motherTongue || "",
//     gender: student.gender || e.gender || "",
//     religion: student.religion || e.religion || "",
//     caste: student.caste || e.caste || "",
//     subCaste: student.subCaste || e.subcaste || e.sub_caste || "",
//     category: student.category || e.category || "",
//     studAadhar:
//       additional.studAadhar || e.stud_aadhar || e.aadhar_no || e.aadhaar || "",
//     currentSchoolClass:
//       additional.currentSchoolClass ||
//       e.current_school_class ||
//       e.previous_school ||
//       "",
//     bloodGroup: additional.bloodGroup || e.blood_group || e.bloodGroup || "",
//     achievements:
//       additional.achievements || e.acheivements || e.achievements || "",
//   };
// };

// function ClassStudentDetails() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { classId } = useParams();
//   const { narId } = getSessionInfo();

//   const [classData, setClassData] = useState(null);
//   const [loadingClass, setLoadingClass] = useState(true);

//   const savedData = getApplicationData(classId);
//   const existingFormId = getFormId(classId);

//   const enquiryData = useMemo(() => {
//     if (location.state?.enquiry) return location.state.enquiry;
//     return getStoredEnquiry(classId);
//   }, [location.state?.enquiry, classId]);

//   const initialValues = useMemo(
//     () => mapEnquiryToFormValues(enquiryData, savedData),
//     [enquiryData, savedData],
//   );

//   const {
//     register,
//     handleSubmit,
//     control,
//     watch,
//     reset,
//     formState: { errors },
//   } = useForm({
//     defaultValues: initialValues,
//     mode: "onChange",
//   });

//   useEffect(() => {
//     reset(initialValues);
//   }, [initialValues, reset]);

//   const [saving, setSaving] = useState(false);

//   const watchedFirstName = watch("firstName");

//   const existingForms = useMemo(() => {
//     const fromState = location.state?.existingForms;
//     if (Array.isArray(fromState) && fromState.length > 0) return fromState;
//     return getStoredExistingForms(narId);
//   }, [location.state?.existingForms, narId]);

//   const isDuplicateChild = useMemo(() => {
//     const enteredFirstName = normalizeName(watchedFirstName);
//     if (!enteredFirstName || !classData) return false;

//     return existingForms.some((form) => {
//       if (
//         existingFormId &&
//         form.form_id &&
//         String(form.form_id) === String(existingFormId)
//       ) {
//         return false;
//       }

//       const sameClass = String(form.class_id) === String(classId);
//       if (!sameClass) return false;

//       return normalizeName(form.first_name) === enteredFirstName;
//     });
//   }, [watchedFirstName, classData, existingForms, existingFormId, classId]);

//   useEffect(() => {
//     setLoadingClass(true);
//     getClasses()
//       .then((result) => {
//         const rawList = Array.isArray(result)
//           ? result
//           : Array.isArray(result?.data)
//             ? result.data
//             : Array.isArray(result?.data?.data)
//               ? result.data.data
//               : [];
//         const stateClassType = normalizeShift(location.state?.classType);
//         const storedClassType = normalizeShift(
//           sessionStorage.getItem(`admission_class_type_${classId}`),
//         );
//         const requestedClassType = stateClassType || storedClassType;
//         if (requestedClassType) {
//           sessionStorage.setItem(
//             `admission_class_type_${classId}`,
//             requestedClassType,
//           );
//         }
//         const matchingClasses = rawList.filter(
//           (item) => String(item.class_id ?? item.id) === String(classId),
//         );
//         const matchedByShift = requestedClassType
//           ? matchingClasses.find(
//               (item) =>
//                 normalizeShift(getClassShift(item)) === requestedClassType,
//             )
//           : undefined;
//         const selected = matchedByShift ?? matchingClasses[0];
//         if (selected) {
//           const resolvedType = matchedByShift
//             ? requestedClassType
//             : normalizeShift(getClassShift(selected)) || requestedClassType;
//           setClassData({
//             label: formatClassLabel({ ...selected, type: resolvedType }),
//             type: resolvedType,
//             dobBounds: getDobBounds(selected),
//           });
//         } else {
//           setClassData(null);
//         }
//       })
//       .finally(() => setLoadingClass(false));
//   }, [classId, location.state?.classType]);

//   const onSubmit = async (data) => {
//     if (isDuplicateChild) {
//       toast.error(DUPLICATE_CHILD_MESSAGE, { id: "duplicate-child-form" });
//       return;
//     }

//     setSaving(true);
//     try {
//       const payload = {
//         first_name: data.firstName,
//         mid_name: data.middleName,
//         last_name: data.lastName,
//         dob: data.dob,
//         birth_place: data.birthPlace,
//         mother_tongue: data.motherTongue,
//         gender: data.gender,
//         religion: data.religion,
//         caste: data.caste,
//         subcaste: data.subCaste,
//         category: data.category,
//         acheivements: data.achievements || "",
//         blood_group: data.bloodGroup || undefined,
//         stud_aadhar: data.studAadhar || "",
//         current_school_class: data.currentSchoolClass || "",
//         class_id: classId,
//         type: classData.type,
//         nar_id: narId,
//       };
//       if (existingFormId) payload.form_id = existingFormId;
//       const result = await saveStudentDetails(payload);
//       const serverFormId = getFormIdFromResponse(result);
//       if (!serverFormId) {
//         throw new Error(
//           "Student details were saved, but the server did not return a form_id.",
//         );
//       }
//       saveFormId(classId, serverFormId);
//       saveApplicationSection(classId, "student", data);
//       sessionStorage.removeItem(`prefill_enquiry_${classId}`);
//       toast.success("Student details saved");
//       navigate(`/class/${classId}/application/address`);
//     } catch (error) {
//       toast.error(getErrorMessage(error, "Could not save student details."));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const inputClass =
//     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
//   const disabledInputClass =
//     "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-100 text-slate-500";
//   const labelClass = "block text-sm font-medium text-slate-700 mb-1";
//   const reqStar = <span className="text-red-500">*</span>;
//   const errClass = "text-xs text-red-600 mt-1";

//   if (loadingClass)
//     return (
//       <ClassLayout>
//         <p className="text-center text-slate-500 py-10">
//           Loading class details...
//         </p>
//       </ClassLayout>
//     );
//   if (!classData)
//     return (
//       <ClassLayout>
//         <p className="text-center text-slate-600 py-10">Class not found.</p>
//       </ClassLayout>
//     );

//   return (
//     <ClassLayout>
//       <ApplicationStepperLayout currentStep={1}>
//         <div className="bg-white rounded-xl shadow-sm p-6">
//           <h2 className="text-center text-teal-700 font-semibold mb-6 border-b border-slate-200 pb-3">
//             🎓 Student Details
//           </h2>
//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//             {isDuplicateChild && (
//               <div
//                 role="alert"
//                 className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
//               >
//                 {DUPLICATE_CHILD_MESSAGE}
//               </div>
//             )}

//             <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
//               <div>
//                 <label className={labelClass}>{reqStar} First Name</label>
//                 <input
//                   className={inputClass}
//                   {...register("firstName", nameRules("first name", true))}
//                 />
//                 {errors.firstName && (
//                   <p className={errClass}>{errors.firstName.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>Middle Name</label>
//                 <input
//                   className={inputClass}
//                   {...register("middleName", nameRules("middle name"))}
//                 />
//                 {errors.middleName && (
//                   <p className={errClass}>{errors.middleName.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>Last Name</label>
//                 <input
//                   className={inputClass}
//                   {...register("lastName", nameRules("last name"))}
//                 />
//                 {errors.lastName && (
//                   <p className={errClass}>{errors.lastName.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Class</label>
//                 <input
//                   className={disabledInputClass}
//                   value={classData.label}
//                   disabled
//                 />
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Date of Birth</label>
//                 <input
//                   type="date"
//                   min={classData.dobBounds.min}
//                   max={classData.dobBounds.max}
//                   className={inputClass}
//                   {...register("dob", dobRulesFor(classData.dobBounds))}
//                 />
//                 <p className="text-xs text-slate-400 mt-1">
//                   Allowed: {formatDMY(classData.dobBounds.min)} to{" "}
//                   {formatDMY(classData.dobBounds.max)}
//                 </p>
//                 {errors.dob && <p className={errClass}>{errors.dob.message}</p>}
//               </div>
//               <div>
//                 <label className={labelClass}>Birth Place</label>
//                 <input
//                   className={inputClass}
//                   {...register("birthPlace", nameRules("birth place"))}
//                 />
//                 {errors.birthPlace && (
//                   <p className={errClass}>{errors.birthPlace.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Mother Tongue</label>
//                 <input
//                   className={inputClass}
//                   {...register(
//                     "motherTongue",
//                     nameRules("mother tongue", true),
//                   )}
//                 />
//                 {errors.motherTongue && (
//                   <p className={errClass}>{errors.motherTongue.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Gender</label>
//                 <CustomSelect
//                   control={control}
//                   name="gender"
//                   rules={{ required: "Required" }}
//                   options={["Male", "Female", "Other"]}
//                 />
//                 {errors.gender && (
//                   <p className={errClass}>{errors.gender.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Religion</label>
//                 <CustomSelect
//                   control={control}
//                   name="religion"
//                   rules={{ required: "Required" }}
//                   options={["Christian", "Hindu", "Muslim", "Sikh", "Other"]}
//                 />
//                 {errors.religion && (
//                   <p className={errClass}>{errors.religion.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className={labelClass}>Caste</label>
//                 <input className={inputClass} {...register("caste")} />
//               </div>
//               <div>
//                 <label className={labelClass}>Sub-caste</label>
//                 <input className={inputClass} {...register("subCaste")} />
//               </div>
//               <div>
//                 <label className={labelClass}>{reqStar} Category</label>
//                 <CustomSelect
//                   control={control}
//                   name="category"
//                   rules={{ required: "Required" }}
//                   options={["General", "OBC", "SC", "ST", "Other"]}
//                 />
//                 {errors.category && (
//                   <p className={errClass}>{errors.category.message}</p>
//                 )}
//               </div>
//             </div>

//             <div className="pt-2">
//               <h2 className="text-center text-teal-700 font-semibold mb-1 border-b border-slate-200 pb-3">
//                 ⭐ Additional Information
//               </h2>
//               <InfoNote className="mt-3 mb-6">
//                 All fields in this section are optional.
//               </InfoNote>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className={labelClass}>Student Aadhaar Card No.</label>
//                   <input
//                     className={inputClass}
//                     inputMode="numeric"
//                     maxLength={12}
//                     {...register("studAadhar", {
//                       onChange: (event) => {
//                         event.target.value = event.target.value
//                           .replace(/\D/g, "")
//                           .slice(0, 12);
//                       },
//                       validate: (value) =>
//                         !value ||
//                         /^\d{12}$/.test(value) ||
//                         "Enter a valid student Aadhaar number.",
//                     })}
//                   />
//                   {errors.studAadhar && (
//                     <p className={errClass}>{errors.studAadhar.message}</p>
//                   )}
//                 </div>
//                 <div>
//                   <label className={labelClass}>Current School and Class</label>
//                   <input
//                     className={inputClass}
//                     maxLength={50}
//                     {...register("currentSchoolClass")}
//                   />
//                 </div>
//                 <div>
//                   <label className={labelClass}>Blood Group</label>
//                   <CustomSelect
//                     control={control}
//                     name="bloodGroup"
//                     options={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
//                   />
//                 </div>
//               </div>
//               <div className="mt-4">
//                 <label className={labelClass}>Achievements (If Any)</label>
//                 <textarea
//                   rows={3}
//                   maxLength={500}
//                   placeholder="Any notable achievements (academic, sports, cultural, etc.)"
//                   className={inputClass}
//                   {...register("achievements")}
//                 />
//               </div>
//             </div>

//             <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
//               <button
//                 type="submit"
//                 disabled={saving || isDuplicateChild}
//                 className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light disabled:opacity-60 disabled:cursor-not-allowed"
//               >
//                 {saving ? "Saving..." : "Save & Continue"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </ApplicationStepperLayout>
//     </ClassLayout>
//   );
// }

// export default ClassStudentDetails;
>>>>>>> develop
