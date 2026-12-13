import { Col } from "react-bootstrap";
import { SiCoursera } from "react-icons/si";
import { ContentCard } from "../../components/ContentCard";
import type { Certification } from "../../data/types";

export interface CertificationListProps {
  certifications: Certification[];
}

/** One card per certification, in order, each in a column of `md` 4. Render inside a `Row`. */
export function CertificationList({ certifications }: CertificationListProps) {
  return (
    <>
      {certifications.map(({ title, image, credentialUrl }) => (
        <Col key={title} md={4} className="project-card-col">
          <ContentCard
            image={image}
            imageAlt={`${title} certificate`}
            title={title}
            headingLevel={3}
            actions={[
              {
                label: "View credential",
                ariaLabel: `View credential: ${title}`,
                href: credentialUrl,
                icon: SiCoursera,
              },
            ]}
          />
        </Col>
      ))}
    </>
  );
}
