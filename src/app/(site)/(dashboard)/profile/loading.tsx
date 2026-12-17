import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

export default function ProfileLoading() {
  return (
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
      <Skeleton animation="pulse" variant="rounded" sx={{ height: 32, width: 192 }} />
      <Skeleton animation="pulse" variant="rounded" sx={{ height: 16, width: 256 }} />
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
        }}
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            animation="pulse" variant="rounded"
            sx={{ height: 112, borderRadius: "16px" }}
          />
        ))}
      </Box>
      <Skeleton
        animation="pulse" variant="rounded"
        sx={{ height: 192, borderRadius: "16px" }}
      />
      <Skeleton
        animation="pulse" variant="rounded"
        sx={{ height: 256, borderRadius: "16px" }}
      />
    </Box>
  );
}
