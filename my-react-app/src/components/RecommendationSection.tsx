import React, { useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRecommendations } from '../hook/useRecommendations';
import ProuductCardSimple from './ProductCardSimple';
import { SubTitle } from '../pages/Main.styled';
import * as S from './ProductSimpleList.styled';
import Loading from './Loading';
import { useNavigate } from 'react-router-dom';
import { UseQueryResult } from '@tanstack/react-query';
import { Product } from '../type/product';
import { RecommendationResponse } from '../type/user';
import { useUserReviews } from '../hook/useUserReviews';

const RecommendationContent: React.FC<{ userId: number; token: string }> = ({ userId, token }) => {
  const { data, isLoading, error }: UseQueryResult<{ recommendations: RecommendationResponse; products: Product[] }, Error> = useRecommendations(userId, token);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const width = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({
        left: direction === "right" ? width : -width,
        behavior: "smooth",
      });
    }
  };

  if (error) {
    throw (error instanceof Error ? error : new Error('추천 데이터를 불러오는 중 오류가 발생했습니다.'));
  }

  if (isLoading) {
    return (
      <div style={{ width: "100%" }}>
        <S.WhiteContainer>
          <Loading />
        </S.WhiteContainer>
      </div>
    );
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
            {data.products.map((product) => (
              <ProuductCardSimple key={product.id} product={product} />
            ))}
          </S.Grid>
        </S.ProductWrapper>
        <S.ScrollButton onClick={() => scroll("right")}>▶</S.ScrollButton>
      </S.CarouselWrapper>
    </S.ListWrapper>
  );
};

const RecommendationSection = () => {
  const { token, me } = useAuth();
  const navigate = useNavigate();

  if (!token || !me) {
    return (
      <div style={{ width: "100%" }}>
        <SubTitle>개인 추천 (로그인 필요)</SubTitle>
        <S.WhiteContainer>
          로그인하고 개인화 추천을 받아보세요!
          <S.LoginButton onClick={() => navigate('/static/Login')}>
            login
          </S.LoginButton>
        </S.WhiteContainer>
      </div>
    );
  }

  const { data: userReviews, isLoading: reviewsLoading } = useUserReviews(me.userId, token);

  if (reviewsLoading) {
    return (
      <div style={{ width: "100%" }}>
        <S.WhiteContainer>
          <Loading />
        </S.WhiteContainer>
      </div>
    );
  }

  const reviewCount = userReviews?.length ?? 0;

  if (reviewCount <= 5) {
    return (
      <div style={{ width: "100%" }}>
        <SubTitle>개인 추천 안내</SubTitle>
        <S.WhiteContainer>
          더 정확한 추천을 위해 먼저 온보딩을 진행해 주세요.
          <S.LoginButton onClick={() => navigate('/static/Onboarding')}>
            온보딩 하러 가기
          </S.LoginButton>
        </S.WhiteContainer>
      </div>
    );
  }

  return (
    <RecommendationContent userId={me.userId} token={token} />
  );
};

export default RecommendationSection;


