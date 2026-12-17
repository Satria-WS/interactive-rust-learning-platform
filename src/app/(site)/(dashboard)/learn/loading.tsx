import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

export default function LearnLoading() {
  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: "72rem",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        px: { xs: 2, sm: 3 },
        py: 5,
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Skeleton animation="pulse" variant="rounded" sx={{ height: 12, width: 192 }} />
        <Skeleton animation="pulse" variant="rounded" sx={{ height: 32, width: 320 }} />
        <Skeleton
          animation="pulse" variant="rounded"
          sx={{ height: 16, width: "100%", maxWidth: 576 }}
        />
      </Box>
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
          <Box
            key={index}
            sx={{
              borderRadius: "16px",
              border: "1px solid var(--mui-palette-divider)",
              backgroundColor: "var(--mui-palette-background-paper)",
              p: 3,
            }}
          >
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 12, width: 80 }} />
            <Skeleton
              animation="pulse" variant="rounded"
              sx={{ mt: 1.5, height: 32, width: 64 }}
            />
            <Skeleton
              animation="pulse" variant="rounded"
              sx={{ mt: 1, height: 12, width: 128 }}
            />
          </Box>
        ))}
      </Box>
      <Skeleton animation="pulse" variant="rounded" sx={{ height: 160, width: "100%", borderRadius: "16px" }} />
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, minmax(0, 1fr))",
          },
        }}
      >
        <Skeleton animation="pulse" variant="rounded" sx={{ height: 224, width: "100%", borderRadius: "16px" }} />
        <Skeleton animation="pulse" variant="rounded" sx={{ height: 224, width: "100%", borderRadius: "16px" }} />
      </Box>
    </Box>
  );
}
