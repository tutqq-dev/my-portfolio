import {
  fullStackCertificateImage,
  cloudCertificateImage,
  devOpsCertificateImage,
} from "./images";
import type { Certification } from "./types";

// Annex B section 4.4. The alternative text is the title followed by " certificate" (section 9).
export const certifications: Certification[] = [
  {
    title: "IBM Full Stack Software Developer Specialization",
    image: fullStackCertificateImage,
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/certificate/8UHKKBS8F3PJ",
  },
  {
    title: "Cloud Application Development Foundations Specialization",
    image: cloudCertificateImage,
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/certificate/4PJNMAHZM55S",
  },
  {
    title: "IBM DevOps and Software Engineering Specialization",
    image: devOpsCertificateImage,
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/certificate/LSA8Y5HZHPUU",
  },
];
