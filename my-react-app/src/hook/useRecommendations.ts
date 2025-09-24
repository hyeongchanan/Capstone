import { useQuery, useSuspenseQuery, UseQueryResult } from '@tanstack/react-query';
import { runRecommendations } from '../api/salesAPI';
import { getSale } from '../api/salesAPI';
import { Product } from '../type/product';
import { RecommendationResponse } from '../type/user';

// 추천 결과를 Product로 변환하는 함수
const convertRecommendationsToProducts = async (
  recommendations: RecommendationResponse,
  token: string
): Promise<Product[]> => {
  const products: Product[] = [];
  
  for (const item of recommendations.results) {
    if (item.saleId) {
      try {
        const product = await getSale(item.saleId);
        products.push(product);
      } catch (error) {
        console.warn(`Sale ID ${item.saleId}를 가져올 수 없습니다:`, error);
      }
    }
  }
  
  return products;
};

export function useRecommendations(
  userId: number | null,
  token: string | null
): UseQueryResult<{ recommendations: RecommendationResponse; products: Product[] }, Error> {
  return useQuery<{ recommendations: RecommendationResponse; products: Product[] }, Error>({
    queryKey: ['recommendations', userId],
    queryFn: async () => {
      if (!userId || !token) {
        throw new Error('사용자 ID 또는 토큰이 없습니다');
      }
      
      const recommendations = await runRecommendations(userId, token, 10);
      const products = await convertRecommendationsToProducts(recommendations, token);
      
      return {
        recommendations,
        products
      };
    },
    enabled: !!userId && !!token,
    staleTime: 5 * 60 * 1000, // 5분
    gcTime: 10 * 60 * 1000, // 10분
  });
}

// 무한 스크롤을 위한 추천상품 훅
export function useInfiniteRecommendations(
  userId: number | null,
  token: string | null
): UseQueryResult<{ recommendations: RecommendationResponse; products: Product[] }, Error> {
  return useQuery<{ recommendations: RecommendationResponse; products: Product[] }, Error>({
    queryKey: ['infiniteRecommendations', userId],
    queryFn: async () => {
      if (!userId || !token) {
        throw new Error('사용자 ID 또는 토큰이 없습니다');
      }
      
      // 더 많은 추천상품을 가져오기 위해 topN을 증가
      const recommendations = await runRecommendations(userId, token, 50);
      const products = await convertRecommendationsToProducts(recommendations, token);
      
      return {
        recommendations,
        products
      };
    },
    enabled: !!userId && !!token,
    staleTime: 5 * 60 * 1000, // 5분
    gcTime: 10 * 60 * 1000, // 10분
  });
}
