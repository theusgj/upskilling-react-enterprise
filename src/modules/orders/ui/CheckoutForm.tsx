'use client';

import { Product } from "@/modules/catalog/domain/Product";
import { getProducts } from "@/modules/catalog/services/CatalogService";
import { Loading } from "@/shared/ui/Loading";
import { Alert, Button, FormControl, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { placeOrder } from "../services/OrderClientService";

export function CheckoutForm(){
    const [products, setProducts] = useState<Product[]>([]);
    const [productId, setProductId] = useState('');
    const [quantity, setQuantity] = useState(1);

    const [shippingAddressLine1, setShippingAddressLine1] = useState('');
    const [city, setCity] = useState('');
    const [country, setCountry] = useState('');
    const [postalCode, setPostalCode] = useState('');

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successOrderId, setSuccessOrderId] = useState<string | null>(null);

    useEffect( () => {
        getProducts().then(setProducts);
    }, []);

    async function onPlaceOrder(){
        setSubmitting(true);
        setError(null);
        try{
            const res = await placeOrder({
                items: [{productId, quantity}],
                shippingAddressLine1,
                city,
                country,
                postalCode,
            });

            setSuccessOrderId(res.orderId);
        }catch(e: unknown){
            if(e instanceof Error){
                setError(e.message);
            }
            else{
                setError('Unable to place order. Please review your information!');
            }
        }finally{
            setSubmitting(false);
        }
    }

    if(!products.length) return <Loading/>;

    if(successOrderId){
        return(
            <Paper sx={{ p: 4 }}>
                <Stack spacing={2}>
                    <Typography variant="h5">
                        Order placed Successfully.
                    </Typography>
                    <Alert severity="success">
                        Your order has been created.<br/>
                        <strong>
                            Order ID: 
                        </strong>
                        {successOrderId}
                    </Alert>
                    <Typography variant="body2" color="text.secondary">
                        This is a final state of the checkout flow.<br/>
                        Additional steps (payment, tracking) will be added later.
                    </Typography>
                </Stack>
            </Paper>
        )
    }

    return(
        <Paper sx={{ p: 4}}>
            <Stack spacing={3}>
                <Typography variant="h5">
                    Checkout
                </Typography>

                {error && (
                    <Alert severity="error">
                        { error }
                    </Alert>
                )}

                <FormControl fullWidth>
                    <InputLabel>Product</InputLabel>
                    <Select value={productId} onChange={(e) => setProductId(e.target.value)} disabled={submitting}>
                        {products.map( p => (
                            <MenuItem key={p.id} value={p.id}>
                                {p.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <TextField
                    label="Quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    disabled={submitting}
                />

                <TextField
                    label="Address Line 1"
                    value={shippingAddressLine1}
                    onChange={(e) => setShippingAddressLine1(e.target.value)}
                    disabled={submitting}
                />

                <TextField
                    label="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={submitting}
                />

                <TextField
                    label="Country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    disabled={submitting}
                />

                <TextField
                    label="PostalCode"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    disabled={submitting}
                />

                <Button 
                    variant="contained" 
                    onClick={onPlaceOrder}
                    disabled={submitting || !productId || !city || shippingAddressLine1.trim().length < 5}
                >
                    {submitting ? 'Placing order ...' : 'Place order' }
                </Button>
            </Stack>
        </Paper>
    )
}