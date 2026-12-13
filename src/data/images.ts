import aboutSrc from "../assets/about.png";
import avatarSrc from "../assets/avatar.svg";
import homeMainSrc from "../assets/home-main.svg";
import cloudCertSrc from "../assets/Certificate/CloudApplicationDevelopmentFoundations.png";
import devOpsCertSrc from "../assets/Certificate/IBMDevOpsandSoftwareEngineering.png";
import fullStackCertSrc from "../assets/Certificate/IBMFullStackSoftwareDeveloper.png";
import goldenSampleSrc from "../assets/Projects/golden-sample-services.svg";
import localBackendSrc from "../assets/Projects/local-backend-setup.svg";
import portfolioSrc from "../assets/Projects/portfolio.png";
import simpleBankSrc from "../assets/Projects/simple-bank.svg";
import type { ImageAsset } from "./types";

// Intrinsic pixel sizes as listed in design.md "Assets".
export const homeMainImage: ImageAsset = {
  src: homeMainSrc,
  width: 1000,
  height: 1000,
};
export const avatarImage: ImageAsset = {
  src: avatarSrc,
  width: 217,
  height: 237,
};
export const aboutImage: ImageAsset = {
  src: aboutSrc,
  width: 1000,
  height: 689,
};

export const portfolioProjectImage: ImageAsset = {
  src: portfolioSrc,
  width: 1634,
  height: 709,
};
// Project covers drawn as SVG, 1200 x 630 each.
export const goldenSampleProjectImage: ImageAsset = {
  src: goldenSampleSrc,
  width: 1200,
  height: 630,
};
export const localBackendProjectImage: ImageAsset = {
  src: localBackendSrc,
  width: 1200,
  height: 630,
};
export const simpleBankProjectImage: ImageAsset = {
  src: simpleBankSrc,
  width: 1200,
  height: 630,
};

export const cloudCertificateImage: ImageAsset = {
  src: cloudCertSrc,
  width: 2200,
  height: 1700,
};
export const devOpsCertificateImage: ImageAsset = {
  src: devOpsCertSrc,
  width: 2200,
  height: 1700,
};
export const fullStackCertificateImage: ImageAsset = {
  src: fullStackCertSrc,
  width: 2200,
  height: 1700,
};
