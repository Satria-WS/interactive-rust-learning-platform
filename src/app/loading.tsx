import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

export default function Loading() {
  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100dvh",
        backgroundColor: "background.default",
      }}
    >
      <Box
        sx={{
          mx: "auto",
          width: "100%",
          maxWidth: "56rem",
          display: "flex",
          flexDirection: "column",
          gap: 3,
          px: { xs: 2, sm: 3 },
          py: 5,
        }}
      >
        <Skeleton animation="pulse" variant="rounded" sx={{ height: 32, width: 256 }} />
        <Skeleton animation="pulse" variant="rounded" sx={{ height: 16, width: "100%", maxWidth: 448 }} />
        <Skeleton animation="pulse" variant="rounded" sx={{ height: 192, width: "100%", borderRadius: "16px" }} />
        <Skeleton animation="pulse" variant="rounded" sx={{ height: 256, width: "100%", borderRadius: "16px" }} />
      </Box>
      <Box
        component="span"
        sx={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap",
        }}
      >
        Loading KaratRust…
      </Box>
    </Box>
  );
}