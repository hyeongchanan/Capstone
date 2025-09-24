import React, { useRef, useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useInfiniteRecommendations } from '../hook/useRecommendations';
import ProuductCardSimple from './ProductCardSimple';
import { SubTitle } from '../pages/Main.styled';
import * as S from './ProductSimpleList.styled';
import Loading from './Loading';
import { useNavigate, useLocation } from 'react-router-dom';
import { UseQueryResult } from '@tanstack/react-query';
import { Product } from '../type/product';
import { RecommendationResponse } from '../type/user';
import { useUserReviews, UserReviewWithProduct } from '../hook/useUserReviews';


const RecommendationContent: React.FC<{ userId: number; token: string }> = ({ userId, token }) => {
  const { data, error, isLoading }: UseQueryResult<{ recommendations: RecommendationResponse; products: Product[] }, Error> = useInfiniteRecommendations(userId, token);
  const [visibleCount, setVisibleCount] = useState(10);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // 현재 보여줄 상품들만 필터링
  const visibleProducts = useMemo(() => {
    return data?.products ? data.products.slice(0, visibleCount) : [];
  }, [data?.products, visibleCount]);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const width = scrollRef.current.clientWidth;
      const currentScrollLeft = scrollRef.current.scrollLeft;
      const maxScrollLeft = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
      
      // 오른쪽으로 스크롤할 때 끝에 도달했으면 더 많은 상품 로드
      if (direction === "right" && currentScrollLeft >= maxScrollLeft - 10) {
        if (data?.products && visibleCount < data.products.length) {
          setVisibleCount(prev => Math.min(prev + 5, data.products.length));
          // 잠시 후 스크롤 실행 (상품이 추가된 후)
          setTimeout(() => {
            if (scrollRef.current) {
              scrollRef.current.scrollBy({
                left: width,
                behavior: "smooth",
              });
            }
          }, 100);
          return;
        }
      }
      
      scrollRef.current.scrollBy({
        left: direction === "right" ? width : -width,
        behavior: "smooth",
      });
    }
  };

  // 추천 데이터를 불러오는 중일 때 로딩 표시
  if (isLoading) {
    return (
      <div style={{ width: "100%" }}>
        <S.WhiteContainer>
          <Loading 
            type="enhanced" 
            message="추천 상품을 불러오는 중..."
          />
        </S.WhiteContainer>
      </div>
    );
  }

  if (error) {
    throw (error instanceof Error ? error : new Error('추천 데이터를 불러오는 중 오류가 발생했습니다.'));
  }

  if (!data?.products || data.products.length === 0) {
    return (
      <div style={{ width: "100%" }}>
        <S.WhiteContainer>
          추천 결과가 없습니다
        </S.WhiteContainer>
      </div>
    );
  }

  return (
    <S.ListWrapper>
      <S.CarouselWrapper>
        <S.ScrollButton left onClick={() => scroll("left")}>◀</S.ScrollButton>
        <S.ProductWrapper>
          <S.Grid ref={scrollRef}>
            {visibleProducts.map((product) => (
              <ProuductCardSimple key={product.id} product={product} />
            ))}
          </S.Grid>
        </S.ProductWrapper>
        <S.ScrollButton onClick={() => scroll("right")}>▶</S.ScrollButton>
      </S.CarouselWrapper>
    </S.ListWrapper>
  );
};

// 사용자 리뷰 데이터를 처리하는 컴포넌트
const UserReviewsHandler: React.FC<{ userId: number; token: string }> = ({ userId, token }) => {
  const { data: userReviews, isLoading: reviewsLoading } = useUserReviews(userId, token);
  const navigate = useNavigate();

  // 리뷰 데이터를 불러오는 중일 때 로딩 표시
  if (reviewsLoading) {
    return (
      <div style={{ width: "100%" }}>
        <S.WhiteContainer>
          <Loading 
            type="enhanced" 
            message="리뷰 데이터를 불러오는 중..."
          />
        </S.WhiteContainer>
      </div>
    );
  }

  const reviewCount = (userReviews as UserReviewWithProduct[])?.length ?? 0;

  if (reviewCount < 5) {
    return (
      <div style={{ width: "100%" }}>

        <S.WhiteContainer>
          추천을 위해 상품 리뷰 또는 온보딩을 진행해 주세요
          <S.LoginButton  onClick={() => navigate('/static/Onboarding')}>
            Onboarding
          </S.LoginButton>
          <p style={{ fontSize: "12px", color: "#888" }}>(온보딩을 완료했는데도 이 메세지가 나온다면 새로고침을 눌러주세요)</p>
        </S.WhiteContainer>
      </div>
    );
  }

  return <RecommendationContent userId={userId} token={token} />;
};

const RecommendationSection = () => {
  const { token, me } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  if (!token || !me) {
    return (
      <div style={{ width: "100%" }}>
        <S.WhiteContainer>
          로그인하고 맞춤 추천을 받아보세요!
          <S.LoginButton onClick={() => navigate('/static/Login', { state: { from: location.pathname } })}>
            login
          </S.LoginButton>
        </S.WhiteContainer>
      </div>
    );
  }

  return <UserReviewsHandler userId={me.userId} token={token} />;
};

export default RecommendationSection;


