import styled from "styled-components";
import { colors } from "../style/themes";

export const CardSection = styled.div`
  margin-bottom: 0;
  background: #fff;
  border-radius: 12px;
  margin: 2px;
`;

export const Card = styled.div`
  display: flex;
  align-items: flex-start;

  border-radius: 12px;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
  padding: 16px;

  &:hover {
    background:rgba(34, 131, 229, 0.13);
    cursor: pointer;
  }
`;

export const ImageWrapper = styled.div`
  flex: 0 0 120px;
  height: 160px;
  margin-right: 16px;
  overflow: hidden;
  border-radius: 8px;

  @media (max-width: 768px) {
    flex: 0 0 100px;
    height: 140px;
  }

`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;

`;

export const InfoArea = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 6px;
`;

export const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 8px;
`;

export const Describe = styled.div`
  font-size: 14px;
  color: #64748b;
  margin-bottom: 8px;
`;

export const Price = styled.span`
  font-size: 18px;
  font-weight: 700;
  color: ${colors.mainBlue};
  margin-top: auto;
`;

export const Aside = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 80px;
  height: 90%;
  border-left: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 10px;
`;

export const Mall = styled.span`
  font-size: 12px;
  color: #64748b;
  font-weight: 500;
`;

export const Ad = styled.span`
  font-size: 11px;
  color: #fff;
  background: #ef4444;
  padding: 2px 6px;
  border-radius: 4px;
`;

export const EasyPay = styled.span`
  img {
    height: 16px;
  }
`;
