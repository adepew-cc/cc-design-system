import { Controller, Get, Param } from '@nestjs/common';
import { ContentService } from './content.service';
import type { ContentPage, ContentIndex, ContentResponse } from '@cc/design-content-model';

@Controller('api/content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get('index')
  async getIndex(): Promise<ContentIndex> {
    return this.contentService.getIndex();
  }

  @Get('pages')
  async getAllPages(): Promise<ContentPage[]> {
    return this.contentService.getAllPages();
  }

  @Get('pages/:slug')
  async getPage(@Param('slug') slug: string): Promise<ContentResponse> {
    const [page, index] = await Promise.all([
      this.contentService.getPage(slug),
      this.contentService.getIndex(),
    ]);

    return { page, index };
  }
}
