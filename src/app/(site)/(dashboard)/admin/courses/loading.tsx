import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

export default function AdminLoading() {
  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: "72rem",
        display: "flex",
        flexDirection: "column",
        gap: 3,
        px: { xs: 2, sm: 3 },
        py: 5,
      }}
    >
      <Skeleton variant="rounded" sx={{ height: 32, width: 224 }} />
      <Skeleton
        variant="rounded"
        sx={{ height: 16, width: "100%", maxWidth: 576 }}
      />
      <Skeleton
        variant="rounded"
        sx={{ height: 256, borderRadius: "16px" }}
      />
      <Skeleton
        variant="rounded"
        sx={{ height: 384, borderRadius: "16px" }}
      />
    </Box>
  );
}
