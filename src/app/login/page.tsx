'use client';

import { login as loginClient } from "@/modules/auth/services/AuthClientService";
import { Alert, Box, Button, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage(){
    const router = useRouter();

    const [email, setEmail] = useState('demo@accenture.com');
    const [password, setPassword] = useState('demo');

    const[submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        setSubmitting(true);
        setError(null);

        try{
            await loginClient({email, password});
            router.replace('/checkout');
        }
        catch{
            setError('Invalid credentials');
            setSubmitting(false);
        }
    }

    return(
        <Container maxWidth="sm" sx={{ py: 6}} >
            <Paper elevation={1} sx={{ p: 4 }} >
                <Stack spacing={3}>
                    <Box>
                        <Typography variant="h5" gutterBottom>
                            Sign In
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Use your credentials to access protected areas (Checkout)
                        </Typography>
                    </Box>

                    {error && <Alert severity="error">{error}</Alert>}

                    <Box component="form" onSubmit={onSubmit} noValidate>
                        <Stack spacing={2}>
                            <TextField
                                label="Email"
                                value={email}
                                onChange={(e)=> setEmail(e.target.value)}
                                autoComplete="email"
                                fullWidth
                                required
                            />
                            <TextField
                                label="Password"
                                value={password}
                                onChange={(e)=> setPassword(e.target.value)}
                                autoComplete="current-password"
                                fullWidth
                                required
                            />
                            <Button 
                                type="submit"
                                variant="contained"
                                size="large"
                                disabled={submitting}    
                            >
                                {submitting ? 'Signing in ...': 'Sign In'}
                            </Button>

                            <Alert severity="info">
                                Demo user: <b>demo@accenture.com</b>
                            </Alert>
                        </Stack>
                    </Box>
                </Stack>
            </Paper>
        </Container>
    )
}