import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useUserReviews } from "../hook/useUserReviews";
import StarRating from "../components/StarRating";
import {
  Header,
  Nav,
  NavLink,
  Section,
  SectionTitle,
  Row,
  Avatar,
  UserInfo,
  ButtonGroup,
  Button,
  Grid,
  Card,
  Panel,
  Footer,
} from "./My.styled";
import { BasicBase, MainSection, Spacer } from "../style/common.styled";

const My = () => {
  const { logOut, me, token } = useAuth();
  const navigate = useNavigate();
  const { data: userReviews, isLoading: reviewsLoading } = useUserReviews(me?.userId || null, token);

  const handleLogOut = () => {
    logOut();
    navigate("/static/login");
  };

  // 로그인하지 않은 경우 처리
  if (!token || !me) {
    return (
      <BasicBase>
        <Spacer h={48}/>
        <MainSection>
          <Section>
            <div style={{ 
              textAlign: 'center', 
              padding: '60px 20px',
              background: '#f8fafc',
              borderRadius: '12px',
              border: '1px solid #e2e8f0'
            }}>
              <h2 style={{ color: '#64748b', marginBottom: '16px' }}>로그인이 필요합니다</h2>
              <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
                사용자 정보를 보려면 로그인해주세요.
              </p>
              <Button primary onClick={() => navigate("/static/login")}>
                로그인하러 가기
              </Button>
            </div>
          </Section>
        </MainSection>
      </BasicBase>
    );
  }

  return (
    <BasicBase>
      <Spacer h={48}/>
      <MainSection>
        {/* 프로필 */}
        <Section>
          <Row>
            <Avatar>
              {(me.username || me.usernameOrEmail || "사용자").charAt(0).toUpperCase()}
            </Avatar>
            <UserInfo>
              <h1>{me.username || me.usernameOrEmail || "사용자"}</h1>
              <div className="email">{me.email || ""}</div>
              <div className="role" style={{ 
                fontSize: '12px', 
                color: '#64748b', 
                marginTop: '4px' 
              }}>
                {me.role || "일반 사용자"}
              </div>
              <ButtonGroup>
                <Button primary>프로필 수정</Button>
                <Button onClick={handleLogOut}>로그아웃</Button>
              </ButtonGroup>
            </UserInfo>
          </Row>
        </Section>

        {/* 내가 리뷰한 상품 */}
        <Section>
          <SectionTitle>⭐ 내가 리뷰한 상품</SectionTitle>
          {reviewsLoading ? (
            <Panel>
              <div style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>
                리뷰를 불러오는 중...
              </div>
            </Panel>
          ) : userReviews && userReviews.length > 0 ? (
            <Grid>
              {userReviews.map((item, index) => (
                <Card key={index} onClick={() => navigate(`/static/DetailPage/${item.product.id}`, { state: { product: item.product } })}>
                  <div className="card-image" style={{ 
                    position: 'relative', 
                    overflow: 'hidden',
                    height: '200px',
                    width: '100%'
                  }}>
                    <img 
                      src={item.product.imageLink || ""} 
                      alt={item.product.blurayTitle || ""}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        borderRadius: '12px 12px 0 0',
                        transition: 'transform 0.3s ease'
                      }}
                    />
                    {/* 호버 시 이미지 확대 효과 */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.1) 100%)',
                      borderRadius: '12px 12px 0 0'
                    }} />
                  </div>
                  <div className="card-content" style={{ padding: '16px', flex: 1 }}>
                    <div className="card-text" style={{ 
                      fontSize: '15px', 
                      fontWeight: '700',
                      marginBottom: '12px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      color: '#1a202c',
                      lineHeight: '1.3'
                    }}>
                      {item.product.blurayTitle}
                    </div>
                    
                    <div style={{ 
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      <span style={{ 
                        fontSize: '12px', 
                        fontWeight: '600', 
                        color: '#64748b' 
                      }}>
                        내 평점:
                      </span>
                      <StarRating 
                        rating={item.review.rating || 0} 
                        size="medium" 
                        showScore={true}
                      />
                    </div>
                    
                    {item.review.reviewComment && (
                      <div style={{ 
                        fontSize: '13px', 
                        color: '#64748b',
                        lineHeight: '1.4',
                        marginBottom: '8px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        "{item.review.reviewComment}"
                      </div>
                    )}
                    
                    <div style={{ 
                      fontSize: '11px', 
                      color: '#94a3b8',
                      textAlign: 'right',
                      fontWeight: '500',
                      marginTop: 'auto'
                    }}>
                      {item.review.createdAt ? new Date(item.review.createdAt).toLocaleDateString('ko-KR') : ''}
                    </div>
                  </div>
                </Card>
              ))}
            </Grid>
          ) : (
            <Panel>
              <h3>아직 리뷰한 상품이 없습니다</h3>
              <p>상품에 리뷰를 남기면 여기에 표시됩니다.</p>
            </Panel>
          )}
        </Section>

        {/* 찜한 타이틀 */}
        <Section>
          <SectionTitle>💖 찜한 타이틀</SectionTitle>
          <Grid>
            {[...Array(5)].map((_, i) => (
              <Card key={i}>
                <div className="card-icon">🎬</div>
                <div className="card-text">영화 제목 {i + 1}</div>
              </Card>
            ))}
          </Grid>
        </Section>

        {/* 최근 본/구매한 타이틀 */}
        <Section>
          <SectionTitle>🕒 최근 본/구매한 타이틀</SectionTitle>
          <Panel>
            <h3>최근 활동</h3>
            <p>최근에 본 영화나 구매한 블루레이 목록이 여기에 표시됩니다.</p>
          </Panel>
        </Section>

        {/* 설정 */}
        <Section>
          <SectionTitle>⚙️ 설정</SectionTitle>
          <Panel>
            <h3>알림 및 선호도 설정</h3>
            <p>알림 설정, 추천 선호도, 개인정보 설정을 관리할 수 있습니다.</p>
          </Panel>
        </Section>
      </MainSection>

      <Footer>© 2025 Blu-ray Recommender</Footer>
    </BasicBase>
  );
};

export default My;
