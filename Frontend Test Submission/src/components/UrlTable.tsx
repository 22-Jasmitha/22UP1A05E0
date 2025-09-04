import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Link as MuiLink,
} from "@mui/material";
import { Link } from "react-router-dom";

interface UrlItem {
  id: string;
  originalUrl: string;
  shortUrl: string;
}

interface UrlTableProps {
  urls: UrlItem[];
}

const UrlTable: React.FC<UrlTableProps> = ({ urls }) => {
  return (
    <TableContainer component={Paper} sx={{ marginTop: 4 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <b>Original URL</b>
            </TableCell>
            <TableCell>
              <b>Short URL</b>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {urls.map((url) => (
            <TableRow key={url.id}>
              {/* External original URL */}
              <TableCell>
                <MuiLink href={url.originalUrl} target="_blank" rel="noopener">
                  {url.originalUrl}
                </MuiLink>
              </TableCell>

              {/* Internal short URL */}
              <TableCell>
                <Link to={`/r/${url.shortUrl}`} style={{ color: "blue", textDecoration: "underline" }}>
                  {window.location.origin}/r/{url.shortUrl}
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UrlTable;
