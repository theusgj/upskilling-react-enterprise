'use client';

import { useEffect, useState } from "react";
import { Product } from "../domain/Product";
import { getProducts } from "../services/CatalogService";
import { Alert, CircularProgress, Grid } from "@mui/material";
import { ProductCard } from "./ProductCard";
import { ApiError } from "@/shared/infrastructure/ApiError";
import { Loading } from "@/shared/ui/Loading";
import { ErrorMessage } from "@/shared/ui/ErrorMessage";

export function ProductList(){
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect( ()=> {
        getProducts()
            .then(setProducts)
            .catch( (err: unknown) => {
                if(err instanceof ApiError){
                    setError(`Error ${err.status}: ${err.message}`);
                }
                else{
                    setError('UnExpected Error');
                }
            })
            .finally( () => setLoading(false));
    }, []);

    if (loading) return <Loading />;
    if (error) return <ErrorMessage message={error}/>;

    return (
        <Grid container spacing={2}>
            {products.map(product => (
                <Grid key={product.id} size={{ xs:12, md:4 }}>
                    <ProductCard product={product} />
                </Grid>
            ))}
        </Grid>
    );
} 