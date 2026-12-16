import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

export default function WorkspaceLoading() {
  return (
    <Box sx={{ display: "flex", height: "100%", minHeight: 0, flexDirection: "column" }}>
      <Box
        sx={{
          display: "flex",
          flexShrink: 0,
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
          borderBottom: 1,
          borderColor: "divider",
          backgroundColor: "background.paper",
          px: { xs: 2, sm: 3 },
          py: 1.5,
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Skeleton animation="pulse" variant="text" width={160} height={16} />
          <Skeleton animation="pulse" variant="text" width={224} height={24} />
        </Box>
        <Skeleton animation="pulse" variant="rounded" width={112} height={36} />
      </Box>
      <Box
        sx={{
          display: "grid",
          minHeight: 0,
          flex: 1,
          gap: 1,
          p: 1,
          gridTemplateColumns: { lg: "26% 1fr 26%" },
        }}
      >
        <Box sx={{ borderRadius: 2, border: 1, borderColor: "divider", backgroundColor: "background.paper", p: 2 }}>
          <Skeleton animation="pulse" variant="text" width={160} height={20} />
          <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 1 }}>
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton key={index} animation="pulse" variant="text" width="100%" height={16} />
            ))}
          </Box>
        </Box>
        <Box
          sx={{
            display: { xs: "none", lg: "block" },
            borderRadius: 2,
            border: 1,
            borderColor: "divider",
            backgroundColor: "background.paper",
            p: 1,
          }}
        >
          <Skeleton
            animation="pulse"
            variant="rectangular"
            width="100%"
            height="100%"
            sx={{ backgroundColor: "var(--mui-palette-terminal-background)" }}
          />
        </Box>
        <Box
          sx={{
            display: { xs: "none", lg: "block" },
            borderRadius: 2,
            border: 1,
            borderColor: "divider",
            backgroundColor: "background.paper",
            p: 2,
          }}
        >
          <Skeleton animation="pulse" variant="text" width={96} height={20} />
          <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 1 }}>
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} animation="pulse" variant="text" width="100%" height={16} />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}