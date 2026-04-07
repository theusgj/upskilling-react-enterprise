import { RequireAuth } from "@/modules/auth/ui/RequireAuth";
import { Alert, Container, Paper, Stack, Typography } from "@mui/material";

export default function CheckoutPage() {
    return (
        <RequireAuth>
            <Container maxWidth="md" sx={{ py: 6 }}>
                <Paper elevation={1} sx={{ p: 4 }}>
                    <Stack spacing={2}>
                        <Typography variant="h5">
                            Checkout (Protected)
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            If you can see this page, you are atuhenticated!.
                        </Typography>

                        <Alert severity="success">
                            Protected route Ok - UI Guard + API guard (Defense in depth).
                        </Alert>
                    </Stack>
                </Paper>
            </Container>
        </RequireAuth>
    )
}