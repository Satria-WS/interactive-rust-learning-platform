import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

export default function CoursesLoading() {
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
      <Skeleton animation="pulse" variant="rounded" sx={{ height: 32, width: 256 }} />
      <Skeleton
        animation="pulse" variant="rounded"
        sx={{ height: 16, width: "100%", maxWidth: 448 }}
      />
      <Skeleton
        animation="pulse" variant="rounded"
        sx={{ height: 96, width: "100%", borderRadius: "16px" }}
      />
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            lg: "repeat(2, minmax(0, 1fr))",
          },
        }}
      >
        <Skeleton
          animation="pulse" variant="rounded"
          sx={{ height: 208, borderRadius: "16px" }}
        />
        <Skeleton
          animation="pulse" variant="rounded"
          sx={{ height: 208, borderRadius: "16px" }}
        />
      </Box>
    </Box>
  );
}
