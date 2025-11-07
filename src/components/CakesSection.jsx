import {
  Button,
  Card,
  CardActions,
  CardMedia,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";

function CakesSection() {
  const cakes = [
    {
      name: "Chocolate Fudge Cake",
      image:
        "https://5.imimg.com/data5/SELLER/Default/2021/6/PX/RV/VM/130511245/chocolate-cake-500x500.jpg",
    },
    {
      name: "Red Velvet Cake",
      image:
        "https://assets.winni.in/product/primary/2022/7/71517.png?dpr=1&w=500",
    },
    {
      name: "Strawberry Shortcake",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187",
    },
    {
      name: "Black Forest Cake",
      image: "https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp",
    },
    {
      name: "Vanilla Cream Cake",
      image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc",
    },
    {
      name: "Cheesecake",
      image:
        "https://legateaucakes.com/cdn/shop/files/Barnyard_JunglePalsCake_3_4b3892ec-cb5e-44b0-b049-381becc3c853.png?v=1712382441",
    },
    {
      name: "Caramel Cake",
      image: "https://hbtbakery.com/wp-content/uploads/2023/10/HBT_compressed-1_page-0086.jpg",
    },
    {
      name: "Pineapple Cream Cake",
      image: "https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp",
    },
  ];

  return (
    <div>
      <Typography variant="h4" mt={6} mb={6}>
        Cakes -
      </Typography>
      <Stack
        direction="row"
        justifyContent="space-evenly"
        gap={4}
        sx={{ flexWrap: "wrap" }}
      >
        {cakes.map((cake) => {
          return (
            <Card sx={{ maxWidth: 345, minWidth: 300, mb: 2 }} key={cake.name}>
              <CardMedia
                sx={{ height: 200, mb: 2 }}
                image={cake.image}
                title="green iguana"
              />

              <Typography variant="h5">{cake.name}</Typography>

              <CardActions>
                <Button size="small">Share</Button>
                <Button size="small">Learn More</Button>
              </CardActions>
            </Card>
          );
        })}
      </Stack>
    </div>
  );
}

export default CakesSection;
