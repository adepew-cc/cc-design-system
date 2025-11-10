import { Controller, Get, Req } from '@nestjs/common';
import type { Request } from 'express';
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

  @Get('pages/*slug')
  async getPage(@Req() request: Request): Promise<ContentResponse> {
    const wildcard = request.params['slug'] ?? '';
    // Express wildcard can return array or string depending on version
    const slugPath = Array.isArray(wildcard) ? wildcard.join('/') : wildcard;
    const normalizedSlug = decodeURIComponent(slugPath);
    const [page, index] = await Promise.all([
      this.contentService.getPage(normalizedSlug),
      this.contentService.getIndex(),
    ]);

    return { page, index };
  }
}
