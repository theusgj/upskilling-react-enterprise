import { RequireAuth } from "@/modules/auth/ui/RequireAuth";
import { CheckoutForm } from "@/modules/orders/ui/CheckoutForm";
import { Alert, Container, Paper, Stack, Typography } from "@mui/material";

export default function CheckoutPage() {
    return (
        <RequireAuth>
            <Container maxWidth="md" sx={{ py: 6 }}>
                <CheckoutForm />
            </Container>
        </RequireAuth>
    )
}