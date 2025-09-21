import React, { useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRecommendations } from '../hook/useRecommendations';
import ProuductCardSimple from './ProductCardSimple';
import { SubTitle } from '../pages/Main.styled';
import * as S from './ProductSimpleList.styled';
import Loading from './Loading';
import { useNavigate } from 'react-router-dom';

const RecommendationSection = () => {
  const { token, me } = useAuth();
  const { data, isLoading, error } = useRecommendations(me?.userId || null, token);
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  
  console.log(me?.userId);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const width = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({
        left: direction === "right" ? width : -width,
        behavior: "smooth",
      });
    }
  };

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

  if (isLoading) {
    return (
      <div style={{ width: "100%" }}>
        <SubTitle>개인 추천</SubTitle>
        <S.ListWrapper>
          <S.CarouselWrapper>
            <S.ProductWrapper>
              <Loading />
            </S.ProductWrapper>
          </S.CarouselWrapper>
        </S.ListWrapper>
      </div>
    );
  }

  if (error) {
    console.error('추천 시스템 에러:', error);
    return (
      <div style={{ width: "100%" }}>
        <SubTitle>개인 추천 (오류 발생)</SubTitle>
        <S.WhiteContainer>
          <div>추천을 불러오는데 실패했습니다</div>
          <div style={{ fontSize: '12px', marginTop: '8px', color: '#999' }}>
            {error.message || '서버 오류가 발생했습니다'}
          </div>
        </S.WhiteContainer>
      </div>
    );
  }

  if (!data?.products || data.products.length === 0) {
    return (
      <div style={{ width: "100%" }}>
        <SubTitle>개인 추천</SubTitle>
        <S.WhiteContainer>
          추천 결과가 없습니다
        </S.WhiteContainer>
      </div>
    );
  }

  return (
    <div style={{ width: "100%" }}>
      <SubTitle>개인 추천</SubTitle>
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
    </div>
  );
};

export default RecommendationSection;
