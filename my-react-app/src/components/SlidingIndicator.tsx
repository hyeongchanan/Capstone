import React from 'react';
import styled from 'styled-components';
import { colors } from '../style/themes';

interface SlidingIndicatorProps {
  currentIndex: number;
  totalItems: number;
  visibleItems: number;
  className?: string;
}

const IndicatorContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
  margin: 20px 0;
  position: relative;
`;

const TrackBar = styled.div`
  width: 300px;
  height: 6px;
  background: linear-gradient(90deg, #e2e8f0, #cbd5e1, #e2e8f0);
  border-radius: 3px;
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const SlidingThumb = styled.div<{ position: number; totalPages: number }>`
  position: absolute;
  top: 50%;
  left: ${props => (props.position / props.totalPages) * 100}%;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
  background: linear-gradient(135deg, ${colors.mainBlue}, ${colors.mainDeepBlue});
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(28, 118, 207, 0.3);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 8px;
    background: white;
    border-radius: 50%;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -8px;
    left: -8px;
    right: -8px;
    bottom: -8px;
    background: radial-gradient(circle, rgba(28, 118, 207, 0.2), transparent);
    border-radius: 50%;
    animation: pulse 2s infinite;
  }
  
  &:hover {
    transform: translate(-50%, -50%) scale(1.2);
    box-shadow: 0 4px 12px rgba(28, 118, 207, 0.4);
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 0.5; transform: scale(1); }
    50% { opacity: 0.8; transform: scale(1.1); }
  }
`;

const ProgressDots = styled.div`
  display: flex;
  gap: 8px;
  margin-left: 20px;
  align-items: center;
`;

const Dot = styled.div<{ active: boolean; index: number; currentPage: number }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.active ? colors.mainBlue : '#cbd5e1'};
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  
  &:hover {
    transform: scale(1.3);
    background: ${props => props.active ? colors.mainDeepBlue : colors.mainBlue};
  }
  
  ${props => props.active && `
    &::before {
      content: '';
      position: absolute;
      top: -4px;
      left: -4px;
      right: -4px;
      bottom: -4px;
      border: 2px solid ${colors.mainBlue};
      border-radius: 50%;
      animation: ripple 1.5s infinite;
    }
  `}
  
  @keyframes ripple {
    0% { transform: scale(1); opacity: 1; }
    100% { transform: scale(1.5); opacity: 0; }
  }
`;

const ProgressText = styled.div`
  margin-left: 20px;
  font-size: 12px;
  color: #64748b;
  font-weight: 600;
  background: linear-gradient(90deg, ${colors.mainBlue}, ${colors.mainDeepBlue});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  min-width: 80px;
  text-align: center;
`;

const SlidingIndicator: React.FC<SlidingIndicatorProps> = ({
  currentIndex,
  totalItems,
  visibleItems,
  className
}) => {
  const totalPages = Math.ceil(totalItems / visibleItems);
  const currentPage = Math.floor(currentIndex / visibleItems);
  const progress = totalItems > visibleItems ? currentPage : 0;

  return (
    <IndicatorContainer className={className}>
      <TrackBar>
        <SlidingThumb 
          position={progress} 
          totalPages={Math.max(totalPages - 1, 1)}
        />
      </TrackBar>
      
      <ProgressDots>
        {Array.from({ length: totalPages }, (_, index) => (
          <Dot 
            key={index} 
            active={index === currentPage}
            index={index}
            currentPage={currentPage}
          />
        ))}
      </ProgressDots>
      
      <ProgressText>
        {currentIndex + 1}-{Math.min(currentIndex + visibleItems, totalItems)} / {totalItems}
      </ProgressText>
    </IndicatorContainer>
  );
};

export default SlidingIndicator;
