import { z } from 'zod';

// Базовые схемы
export const ProductIdSchema = z.union([
  z.string().min(1, "Product ID is required"),
  z.number().int().positive("Product ID must be positive"),
]);

export const QuantitySchema = z.number()
  .int("Quantity must be integer")
  .positive("Quantity must be positive")
  .max(10, "Maximum 10 items per product");

// Схема для добавления товара
export const AddToCartSchema = z.object({
  productId: ProductIdSchema,
  quantity: QuantitySchema.default(1),
  variantId: z.string().optional(),
});

// Схема для обновления количества
export const UpdateCartItemSchema = z.object({
  productId: ProductIdSchema,
  quantity: QuantitySchema,
});

// Схема для удаления товара
export const RemoveCartItemSchema = z.object({
  productId: ProductIdSchema,
});

// Схема для очистки корзины - ИСПРАВЛЕННЫЙ ВАРИАНТ
export const ClearCartSchema = z.object({
  confirm: z.literal(true).refine(val => val === true, {
    message: "Must confirm to clear cart",
  }),
});

// Типы TypeScript на основе схем
export type AddToCartInput = z.infer<typeof AddToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof UpdateCartItemSchema>;
export type RemoveCartItemInput = z.infer<typeof RemoveCartItemSchema>;
export type ClearCartInput = z.infer<typeof ClearCartSchema>;