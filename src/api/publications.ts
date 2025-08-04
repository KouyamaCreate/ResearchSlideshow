import axios from 'axios';
import { ApiResponse } from '../types/Publication';

const API_KEY = process.env.REACT_APP_MICROCMS_API_KEY || '';
const API_URL = process.env.REACT_APP_MICROCMS_API_URL || '';

export const fetchPublications = async (): Promise<ApiResponse> => {
  try {
    // First, get the total count with a small limit
    const initialResponse = await axios.get<ApiResponse>(API_URL, {
      headers: {
        'X-MICROCMS-API-KEY': API_KEY,
      },
      params: {
        limit: 1,
      },
    });
    
    const totalCount = initialResponse.data.totalCount;
    
    // If total count is less than or equal to 100, fetch all at once
    if (totalCount <= 100) {
      const response = await axios.get<ApiResponse>(API_URL, {
        headers: {
          'X-MICROCMS-API-KEY': API_KEY,
        },
        params: {
          limit: totalCount,
        },
      });
      return response.data;
    }
    
    // If more than 100, fetch in batches
    const allContents = [];
    const batchSize = 100;
    let offset = 0;
    
    while (offset < totalCount) {
      const response = await axios.get<ApiResponse>(API_URL, {
        headers: {
          'X-MICROCMS-API-KEY': API_KEY,
        },
        params: {
          limit: batchSize,
          offset: offset,
        },
      });
      
      allContents.push(...response.data.contents);
      offset += batchSize;
    }
    
    return {
      contents: allContents,
      totalCount: totalCount,
      offset: 0,
      limit: totalCount,
    };
  } catch (error) {
    console.error('Failed to fetch publications:', error);
    if (axios.isAxiosError(error)) {
      console.error('API Error Details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        headers: error.response?.headers,
      });
    }
    throw error;
  }
};