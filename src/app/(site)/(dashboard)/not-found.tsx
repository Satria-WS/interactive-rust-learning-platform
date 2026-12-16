import Link from "next/link";
import { Compass } from "lucide-react";
import Box from "@mui/material/Box";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function DashboardNotFound() {
  return (
    <Box sx={{ mx: "auto", width: "100%", maxWidth: 768, px: { xs: 2, sm: 3 }, py: 5 }}>
      <EmptyState
        icon={<Compass size={24} aria-hidden="true" />}
        title="Page not found"
        description="This page does not exist, or the lesson or course you followed was removed."
        action={
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.5,
            }}
          >
            <Button asChild>
              <Link href="/learn">Back to Learn</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/courses">Browse courses</Link>
            </Button>
          </Box>
        }
      />
    </Box>
  );
}