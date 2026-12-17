import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

export default function SettingsLoading() {
  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: "48rem",
        display: "flex",
        flexDirection: "column",
        gap: 3,
        px: { xs: 2, sm: 3 },
        py: 5,
      }}
    >
      <Skeleton animation="pulse" variant="rounded" sx={{ height: 32, width: 160 }} />
      <Skeleton animation="pulse" variant="rounded" sx={{ height: 16, width: 288 }} />
      <Skeleton
        animation="pulse" variant="rounded"
        sx={{ height: 224, borderRadius: "16px" }}
      />
      <Skeleton
        animation="pulse" variant="rounded"
        sx={{ height: 160, borderRadius: "16px" }}
      />
    </Box>
  );
}
