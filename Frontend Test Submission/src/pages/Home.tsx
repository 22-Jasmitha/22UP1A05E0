// Home.tsx
import React, { useState } from "react";
import { Box, Typography, Paper, List, ListItem, ListItemText, Button, Stack } from "@mui/material";
import UrlForm from "../components/UrlForm";


interface ShortUrl {
  originalUrl: string;
  shortUrl: string;
  customCode?: string;
  minutes?: number;
}

const Home: React.FC = () => {
  const [urls, setUrls] = useState<ShortUrl[]>([]);

  const handleAdd = (payload: { originalUrl: string; customCode?: string; minutes?: number }) => {
    const shortCode = payload.customCode || Math.random().toString(36).substring(2, 8);
    const newUrl: ShortUrl = {
      originalUrl: payload.originalUrl,
      shortUrl: `https://short.ly/${shortCode}`, // fake short URL
      customCode: payload.customCode,
      minutes: payload.minutes,
    };

    setUrls((prev) => [newUrl, ...prev]);
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 5, px: 2 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>

      {/* URL Form */}
      <UrlForm onAdd={handleAdd} />

      {/* Display Shortened URLs */}
      <Paper sx={{ mt: 3, p: 2 }}>
        <Typography variant="h6">Your Shortened URLs</Typography>
        {urls.length === 0 ? (
          <Typography sx={{ mt: 2 }}>No URLs shortened yet.</Typography>
        ) : (
          <List>
            {urls.map((item, index) => (
              <ListItem key={index} divider>
                <ListItemText
                  primary={
                    <a href={item.originalUrl} target="_blank" rel="noopener noreferrer">
                      {item.originalUrl}
                    </a>
                  }
                  secondary={
                    <Stack direction="row" spacing={2} alignItems="center">
                      {/* Short URL clickable: opens original URL */}
                      <a href={item.originalUrl} target="_blank" rel="noopener noreferrer">
                        {item.shortUrl}
                      </a>

                      {/* Optional expiry */}
                      {item.minutes && <Typography>Expires in: {item.minutes} mins</Typography>}

                      {/* Copy button */}
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => navigator.clipboard.writeText(item.shortUrl)}
                      >
                        Copy
                      </Button>
                    </Stack>
                  }
                />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>
    </Box>
  );
};

export default Home;
