{favorites.map((product: ProductPreview) => (
              <Product 
                key={product.id} 
                product={product}
              />
            ))}