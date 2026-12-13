import { useState } from "react";
import { Button, Row } from "react-bootstrap";
import { AiOutlineDownload } from "react-icons/ai";
import { downloadResumePdf } from "./resumePdf";

export interface DownloadRowProps {
  markdown: string;
}

/** A row with the download button. The PDF is made from the markdown in the browser when the button is pressed. */
export function DownloadRow({ markdown }: DownloadRowProps) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const onClick = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await downloadResumePdf(markdown);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Row className="resume-download-row justify-content-center">
      <Button
        className="resume-download"
        onClick={onClick}
        disabled={busy}
        aria-busy={busy}
      >
        <AiOutlineDownload />
        &nbsp;{busy ? "Preparing PDF..." : "Download CV"}
      </Button>
      {failed && (
        <p className="resume-failure" role="alert">
          The PDF could not be created. Please try again.
        </p>
      )}
    </Row>
  );
}
