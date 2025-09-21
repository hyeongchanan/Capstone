import React, { useState, useEffect } from "react";
import {
  Container,
  LoginBox,
  Title,
  Input,
  Button,
  EasyLogin,
  EasyLoginButtons,
  BottomBox,
  BottomLink,
  LoginForm,
  ErrorMessage,
} from "./Login.styled";
import { NoMenuBar } from "../style/common.styled";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const USER = "user";

const Login = () => {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const auth = useAuth();

  // 이미 로그인된 상태라면 마이페이지로 리다이렉트
  useEffect(() => {
    if (auth.token && auth.me) {
      navigate("/static/My");
    }
  }, [auth.token, auth.me, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    
    try {
      await auth.logIn(usernameOrEmail, password);
      navigate("/static/My");
    } catch (error) {
      console.log("에러");
      console.log((error as Error).message);
      setMessage("로그인에 실패했습니다. 아이디와 비밀번호를 확인해주세요.");
    }
  };

  return (
    <NoMenuBar>
      <Container>
        <LoginBox>
          <Title>LOGIN</Title>
          
          <LoginForm onSubmit={handleLogin}>
            <Input
              type="text"
              placeholder="아이디 또는 이메일"
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" disabled={auth.loading}>
              {auth.loading ? "로그인 중..." : "로그인"}
            </Button>
          </LoginForm>

          {message && <ErrorMessage>{message}</ErrorMessage>}

          <EasyLogin>
            간편하게 시작하기
            <EasyLoginButtons></EasyLoginButtons>
          </EasyLogin>

          <BottomBox>
            <BottomLink onClick={() => navigate("/static/Signup")}>
              회원가입
            </BottomLink>
          </BottomBox>
        </LoginBox>
      </Container>
    </NoMenuBar>
  );
};

export default Login;
