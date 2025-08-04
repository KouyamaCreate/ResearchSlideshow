export interface Author {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  revisedAt: string;
  isVisible: boolean;
  name_jp: string;
  name_en: string;
  grade: string;
  generation: number;
  links?: any;
}

export interface Publication {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  revisedAt: string;
  title: string;
  authors?: Author[];
  journal?: string;
  year?: number;
  abstract?: string;
  url?: string;
  tags?: string[];
  image?: {
    url: string;
    height: number;
    width: number;
  };
  thumbnail?: {
    url: string;
    height: number;
    width: number;
  };
  video?: {
    url: string;
    height: number;
    width: number;
  };
}

export interface ApiResponse {
  contents: Publication[];
  totalCount: number;
  offset: number;
  limit: number;
}