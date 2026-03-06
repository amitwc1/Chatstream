import Header from '../components/Header';
import LandingPage from '../components/LandingPage';
import { useChatContext } from '../context/ChatContext';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const { onlineCount, startChat } = useChatContext();
  const navigate = useNavigate();

  const handleStartChat = async () => {
    navigate('/chat');
  };

  return (
    <>
      <Header onlineCount={onlineCount} onStartChat={handleStartChat} />
      <LandingPage onStartChat={handleStartChat} onlineCount={onlineCount} />
    </>
  );
}
