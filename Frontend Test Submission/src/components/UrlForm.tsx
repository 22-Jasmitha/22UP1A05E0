import React, { useState } from "react";
import { Box, TextField, Button, Stack } from "@mui/material";

interface Props {
  onAdd: (payload: { originalUrl: string; customCode?: string; minutes?: number }) => void;
}

const UrlForm: React.FC<Props> = ({ onAdd }) => {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [mins, setMins] = useState<number | "">("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    onAdd({
      originalUrl: url.trim(),
      customCode: code.trim() || undefined,
      minutes: typeof mins === "number" ? mins : undefined,
    });

    setUrl("");
    setCode("");
    setMins("");
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          label="Enter long URL"
          variant="outlined"
          fullWidth
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <TextField
          label="Custom short code (optional)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <TextField
          label="Expiry (minutes)"
          type="number"
          value={mins}
          onChange={(e) =>
            setMins(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
        <Button variant="contained" type="submit">
          Shorten
        </Button>
      </Stack>
    </Box>
  );
};

export default UrlForm;
