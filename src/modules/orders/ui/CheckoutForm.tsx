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
        }catch(e){
            setError('Unable to place order. Please review your information!');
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
                        Order placed.
                    </Typography>
                    <Alert severity="success">
                        Order Created Successfully.<br/>
                        <strong>
                            Order ID: 
                        </strong>
                        {successOrderId}
                    </Alert>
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
                {error}

                <FormControl fullWidth>
                    <InputLabel>Product</InputLabel>
                    <Select value={productId} onChange={(e) => setProductId(e.target.value)}>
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
                />

                <TextField
                    label="Address Line 1"
                    value={shippingAddressLine1}
                    onChange={(e) => setShippingAddressLine1(e.target.value)}                
                />

                <TextField
                    label="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}                
                />

                <TextField
                    label="Country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}                
                />

                <TextField
                    label="PostalCode"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}                
                />

                <Button variant="contained" onClick={onPlaceOrder} disabled={submitting}>
                        {submitting ? 'Placing oder ...' : 'Place Order' }
                </Button>
            </Stack>
        </Paper>
    )
}