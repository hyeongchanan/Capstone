import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useRecommendations } from '../hook/useRecommendations';
import ProductCard from './ProductCard';
import { ProductsSection, SubTitle } from '../pages/Main.styled';
import Loading from './Loading';

const RecommendationSection = () => {
  const { token, me } = useAuth();
  const { data, isLoading, error } = useRecommendations(me?.userId || null, token);

  if (!token || !me) {
    return (
      <div style={{ width: "100%" }}>
        <SubTitle>개인 추천 (로그인 필요)</SubTitle>
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#666',
          background: '#fafafa',
          borderRadius: '8px',
          margin: '20px 0'
        }}>
          로그인하면 개인화 추천을 볼 수 있습니다
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div style={{ width: "100%" }}>
        <SubTitle>개인 추천</SubTitle>
        <Loading />
      </div>
    );
  }

  if (error) {
    console.error('추천 시스템 에러:', error);
    return (
      <div style={{ width: "100%" }}>
        <SubTitle>개인 추천 (오류 발생)</SubTitle>
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#666',
          background: '#fafafa',
          borderRadius: '8px',
          margin: '20px 0'
        }}>
          <div>추천을 불러오는데 실패했습니다</div>
          <div style={{ fontSize: '12px', marginTop: '8px', color: '#999' }}>
            {error.message || '서버 오류가 발생했습니다'}
          </div>
        </div>
      </div>
    );
  }

  if (!data?.products || data.products.length === 0) {
    return (
      <div style={{ width: "100%" }}>
        <SubTitle>개인 추천</SubTitle>
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#666',
          background: '#fafafa',
          borderRadius: '8px',
          margin: '20px 0'
        }}>
          추천 결과가 없습니다
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100%" }}>
      <SubTitle>개인 추천</SubTitle>
      <ProductsSection>
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductsSection>
    </div>
  );
};

export default RecommendationSection;
