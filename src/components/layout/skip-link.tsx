import Box from "@mui/material/Box";

const visuallyHidden = {
  border: 0,
  clip: "rect(0 0 0 0)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px",
} as const;

export function SkipLink() {
  return (
    <Box
      component="a"
      href="#main-content"
      sx={{
        ...visuallyHidden,
        "&:focus": {
          position: "fixed",
          left: 16,
          top: 16,
          zIndex: 60,
          width: "auto",
          height: "auto",
          margin: 0,
          overflow: "visible",
          clip: "auto",
          whiteSpace: "normal",
          borderRadius: 2,
          backgroundColor: "primary.main",
          px: 2,
          py: 1,
          fontSize: "0.875rem",
          fontWeight: 600,
          color: "primary.contrastText",
          textDecoration: "none",
        },
      }}
    >
      Skip to content
    </Box>
  );
}
