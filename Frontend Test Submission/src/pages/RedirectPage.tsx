import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, Container } from "@mui/material";

const RedirectPage: React.FC = () => {
  const { code } = useParams<{ code: string }>();
  const [status, setStatus] = useState("Redirecting...");

  useEffect(() => {
    const storedUrls = JSON.parse(localStorage.getItem("urls") || "[]");

    const match = storedUrls.find((url: any) => url.shortUrl === code);

    if (match) {
      // redirect after small delay (for UX)
      setTimeout(() => {
        window.location.href = match.originalUrl;
      }, 1000);
    } else {
      setStatus("Link not found");
    }
  }, [code]);

  return (
    <Container sx={{ marginTop: 6 }}>
      <Typography variant="h6" align="center">
        {status}
      </Typography>
    </Container>
  );
};

export default RedirectPage;
