import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

export default function PathsLoading() {
  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: "64rem",
        display: "flex",
        flexDirection: "column",
        gap: 3,
        px: { xs: 2, sm: 3 },
        py: 5,
      }}
    >
      <Skeleton animation="pulse" variant="rounded" sx={{ height: 32, width: 224 }} />
      <Skeleton
        animation="pulse" variant="rounded"
        sx={{ height: 16, width: "100%", maxWidth: 512 }}
      />
      <Skeleton
        animation="pulse" variant="rounded"
        sx={{ height: 192, borderRadius: "16px" }}
      />
      <Skeleton
        animation="pulse" variant="rounded"
        sx={{ height: 192, borderRadius: "16px" }}
      />
    </Box>
  );
}
