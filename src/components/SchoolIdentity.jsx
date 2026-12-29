import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import logo from "../assets/evolvu-logo.webp";
import { getErrorMessage } from "../services/apiHelpers";
import { getSchoolInformation } from "../services/schoolService";

const FALLBACK_NAME = "Evolvu Smart School";
console.log("getSchoolInformation", getSchoolInformation);
function getSchoolRecord(response) {
  let record = response;

  while (record && typeof record === "object") {
    if (Array.isArray(record)) {
      record = record[0];
      continue;
    }

    const nestedRecord =
      record.data ??
      record.school_information ??
      record.school_info ??
      record.school;
    if (
      !nestedRecord ||
      typeof nestedRecord !== "object" ||
      nestedRecord === record
    ) {
      break;
    }
    record = nestedRecord;
  }

  return record;
}

function getLogoUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";

  const url = value.trim();
  if (/^(https?:|data:|blob:)/i.test(url)) return url;

  const apiOrigin = new URL(
    import.meta.env.VITE_API_BASE_URL || window.location.origin,
    window.location.origin,
  ).origin;
  return new URL(url, apiOrigin).toString();
}

function SchoolIdentity({
  imageClassName,
  nameClassName,
  subtitleClassName,
  containerClassName,
  subtitle = "Online Admission Portal",
}) {
  const [school, setSchool] = useState(null);
  const [imageSrc, setImageSrc] = useState(logo);
  const [schoolCode, setSchoolCode] = useState("");
  // useEffect(() => {
  //   let isMounted = true;

  //   getSchoolInformation()
  //     .then((response) => {
  //       const record = getSchoolRecord(response);
  //       const name = record?.school_name ?? record?.schoolName ?? record?.name;
  //       const schoolLogo =
  //         record?.school_logo ??
  //         record?.school_logo_url ??
  //         record?.school_logo_path ??
  //         record?.logo_url ??
  //         record?.logo;

  //       if (typeof name !== "string" && typeof schoolLogo !== "string") {
  //         throw new Error(
  //           "The school information response did not include a school name or logo.",
  //         );
  //       }

  //       if (isMounted) {
  //         setSchool({
  //           name:
  //             typeof name === "string" && name.trim()
  //               ? name.trim()
  //               : FALLBACK_NAME,
  //         });
  //         const logoUrl = getLogoUrl(schoolLogo);
  //         if (logoUrl) setImageSrc(logoUrl);
  //       }
  //     })
  //     .catch((error) => {
  //       if (isMounted)
  //         toast.error(
  //           getErrorMessage(error, "Could not load school information."),
  //         );
  //     });

  //   return () => {
  //     isMounted = false;
  //   };
  // }, []);
  useEffect(() => {
    let isMounted = true;

    console.log("1. Calling getSchoolInformation API...");

    getSchoolInformation()
      .then((response) => {
        console.log("2. Complete API Response:", response);

        const record = getSchoolRecord(response);
        const code = record?.school_code ?? "";
        setSchoolCode(code.trim().toUpperCase());
        console.log("3. School Record:", record);

        const name = record?.school_name ?? record?.schoolName ?? record?.name;

        console.log("4. School Name:", name);

        const schoolLogo =
          record?.school_logo ??
          record?.school_logo_url ??
          record?.school_logo_path ??
          record?.logo_url ??
          record?.logo;

        console.log("5. School Logo Original Value:", schoolLogo);
        console.log("6. School Logo Type:", typeof schoolLogo);

        if (typeof name !== "string" && typeof schoolLogo !== "string") {
          throw new Error(
            "The school information response did not include a school name or logo.",
          );
        }

        if (isMounted) {
          setSchool({
            name:
              typeof name === "string" && name.trim()
                ? name.trim()
                : FALLBACK_NAME,
          });

          const logoUrl = getLogoUrl(schoolLogo);

          console.log("7. Final Logo URL:", logoUrl);

          if (logoUrl) {
            setImageSrc(logoUrl);
            console.log("8. Logo URL set successfully!");
          } else {
            console.warn("8. Logo URL is empty!");
          }
        }
      })
      .catch((error) => {
        console.error("API ERROR:", error);

        if (isMounted) {
          toast.error(
            getErrorMessage(error, "Could not load school information."),
          );
        }
      });

    return () => {
      isMounted = false;
      console.log("9. SchoolIdentity Component Unmounted");
    };
  }, []);
  return (
    <>
      <div className={containerClassName}>
        {schoolCode === "SACS" ? (
<<<<<<< HEAD
          // SACS: Inline CSS wala image
=======
          // SACS LOGO - HALKA WHITE BACKING + CLEAN THIN BORDER
>>>>>>> develop
          <img
            src={imageSrc}
            alt={`${school?.name ?? FALLBACK_NAME} logo`}
            onError={() => setImageSrc(logo)}
            className={imageClassName}
            style={{
              display: "block",
              width: "65px",
              height: "65px",
              objectFit: "contain",
              backgroundColor: "transparent",
              border: "none",
<<<<<<< HEAD
=======
              borderRadius: "0",
              padding: "0",
>>>>>>> develop
              boxShadow: "none",
              opacity: 1,
              visibility: "visible",
              mixBlendMode: "normal",
<<<<<<< HEAD
            }}
          />
        ) : (
          // Other schools: Purana image code
=======
              filter: [
                // Crisp thin white outline (4 directions, 0 blur)
                "drop-shadow(1px 0 0 rgba(255, 255, 255, 0.9))",
                "drop-shadow(-1px 0 0 rgba(255, 255, 255, 0.9))",
                "drop-shadow(0 1px 0 rgba(255, 255, 255, 0.9))",
                "drop-shadow(0 -1px 0 rgba(255, 255, 255, 0.9))",
                // Peeche halka white tint + subtle depth
                "drop-shadow(0 0 5px rgba(255, 255, 255, 0.22))",
              ].join(" "),
            }}
          />
        ) : (
          // OTHER SCHOOLS - ORIGINAL LOGO
>>>>>>> develop
          <img
            src={imageSrc}
            alt={`${school?.name ?? FALLBACK_NAME} logo`}
            onError={() => setImageSrc(logo)}
            className={imageClassName}
          />
        )}

        <div className="leading-tight">
          <h1 className={nameClassName}>{school?.name ?? FALLBACK_NAME}</h1>

          {subtitle && <p className={subtitleClassName}>{subtitle}</p>}
        </div>
      </div>
    </>
  );
}

export default SchoolIdentity;
