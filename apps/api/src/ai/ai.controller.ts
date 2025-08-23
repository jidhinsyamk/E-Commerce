import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProductsService } from '../products/products.service';

@Controller('ai')
export class AiController {
  constructor(private readonly productsService: ProductsService) {}

  @Post('chat')
  async chat(@Body() body: { message: string; context: string }) {
    const { message, context } = body;
    
    // Simple AI response logic - in production, integrate with OpenAI or similar
    let response = "I'm here to help you with your shopping needs!";
    
    if (message.toLowerCase().includes('product') || message.toLowerCase().includes('item')) {
      response = "I can help you find products! Try searching for specific categories like 'electronics', 'clothing', or 'books'.";
    } else if (message.toLowerCase().includes('price') || message.toLowerCase().includes('cost')) {
      response = "Our products are competitively priced. You can see prices on each product page.";
    } else if (message.toLowerCase().includes('shipping') || message.toLowerCase().includes('delivery')) {
      response = "We offer fast shipping and delivery options. Standard shipping takes 3-5 business days.";
    } else if (message.toLowerCase().includes('return') || message.toLowerCase().includes('refund')) {
      response = "We have a 30-day return policy for most items. Contact our customer service for assistance.";
    }
    
    return { message: response };
  }

  @Post('recommendations')
  @UseGuards(JwtAuthGuard)
  async getRecommendations(@Body() body: { query: string; limit: number }) {
    const { query, limit = 5 } = body;
    
    // Get products based on query
    const products = await this.productsService.search(query);
    
    // Return limited results
    return {
      recommendations: products.slice(0, limit).map(product => ({
        id: product.id,
        name: product.title,
        price: product.price,
        category: product.category || 'General'
      }))
    };
  }
}
