import { DiJava } from "react-icons/di";
import { GrOracle } from "react-icons/gr";
import {
  SiApachekafka,
  SiKeycloak,
  SiMongodb,
  SiOpenapiinitiative,
  SiPostgresql,
  SiRabbitmq,
  SiRedis,
  SiSpringboot,
} from "react-icons/si";
import type { TechEntry } from "./types";

// The skills named in the résumé (src/assets/resume.md), in order.
export const skills: TechEntry[] = [
  { name: "Java", icon: DiJava },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "Apache Kafka", icon: SiApachekafka },
  { name: "RabbitMQ", icon: SiRabbitmq },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Oracle", icon: GrOracle },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Redis", icon: SiRedis },
  { name: "Keycloak", icon: SiKeycloak },
  { name: "OpenAPI", icon: SiOpenapiinitiative },
];
