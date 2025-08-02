import { Product } from "@/types/product";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Card className="theme-transition hover:shadow-xl scale-in group overflow-hidden h-full flex flex-col">
      <CardHeader className="pb-4 p-4">
        <div className="aspect-square relative overflow-hidden rounded-xl">
          <img
            src={product.image}
            alt={product.title}
            className="object-contain w-full h-full p-4 group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between p-4 pt-0 space-y-4">
        <div className="space-y-2">
          <CardTitle className="text-sm md:text-base line-clamp-2 leading-tight group-hover:text-primary transition-colors">
            {product.title}
          </CardTitle>
          <CardDescription className="line-clamp-3 text-xs md:text-sm">
            {product.description}
          </CardDescription>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Badge
              variant="outline"
              className="capitalize text-xs px-2 py-1 flex-shrink-0"
            >
              {product.category}
            </Badge>
            <span className="text-lg md:text-xl font-bold text-primary whitespace-nowrap">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <Star className="h-3 w-3 md:h-4 md:w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-xs md:text-sm font-medium">
                {product.rating.rate}
              </span>
              <span className="text-xs text-muted-foreground">
                ({product.rating.count})
              </span>
            </div>
            <Button size="sm" className="text-xs px-3 py-1 h-8">
              Add to Cart
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
