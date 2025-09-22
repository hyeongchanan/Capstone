import React, { useEffect, useState } from "react";
import { RecommendedItem, RecommendationResponse } from "../type/user";
import { getRecommendedItem } from "../api/recommandAPI";
import { useAuth } from "../context/AuthContext";

const RecommendedList: React.FC<{ topN?: number }> = ({ topN = 5 }) => {
  const { me, token } = useAuth();
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!me?.userId || !token) {
      return; // 인증되지 않은 상태에서는 아무것도 하지 않음
    }

    const fetchRecommendations = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getRecommendedItem(me.userId, topN);
        if (data && data.results) setRecommendation(data);
        else setError("추천 데이터를 불러올 수 없습니다.");
      } catch (err) {
        setError("추천 데이터 요청 중 오류가 발생했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [me?.userId, token, topN]);

  // 인증되지 않은 상태에서는 아무것도 표시하지 않음
  if (!me?.userId || !token) return null;
  
  if (loading) return <div>추천 아이템 로딩 중...</div>;
  if (error) return <div>{error}</div>;
  if (!recommendation) return <div>추천 데이터가 없습니다.</div>;

  return (
    <div>
      <h2>추천 아이템 ({recommendation.results.length})</h2>
      <ul>
        {recommendation.results.map((item, index) => (
          <li key={index}>
            <strong>{item.movieTitle ?? "제목 없음"}</strong>
            {item.reason && <span> - {item.reason}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};

// 예: 토큰에서 userId를 꺼내는 함수 (토큰 구조에 따라 구현)


export default RecommendedList;
