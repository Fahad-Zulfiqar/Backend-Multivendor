import { products } from "../_data/products.js";
import { shops } from "../_data/shops.js";
import { users } from "../_data/users.js";
import { prisma } from "./client.js";

async function main() {
  try {
    // Delete in order of dependencies
    await prisma.cartItem.deleteMany({});
    await prisma.orderItem.deleteMany({});
    await prisma.productImage.deleteMany({});
    await prisma.product.deleteMany({});
    await prisma.category.deleteMany({});
    await prisma.shop.deleteMany({});
    await prisma.user.deleteMany({});

    console.log("✅ Cleared existing data");

    // Create Users
    for (let user of users) {
      await prisma.user.create({
        data: user,
      });
    }
    console.log("✅ Created users");

    // Create Shops
    for (let shop of shops) {
      await prisma.shop.create({
        data: shop,
      });
    }
    console.log("✅ Created shops");

    // Create Categories
    await prisma.category.create({
      data: { categoryName: "Smartwatches" },
    });

    await prisma.category.create({
      data: { categoryName: "Earbuds" },
    });

    await prisma.category.create({
      data: { categoryName: "Headphones" },
    });

    await prisma.category.create({
      data: { categoryName: "BestSellers" },
    });

    console.log("✅ Created categories");

    // Create Products
    for (let product of products) {
      await prisma.product.create({
        data: product,
      });
    }
    console.log("✅ Created products");

    console.log("✅ Seeding completed successfully!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
