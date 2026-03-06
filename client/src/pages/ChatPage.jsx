import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VideoChat from '../components/VideoChat';
import { useChatContext } from '../context/ChatContext';

export default function ChatPage() {
  const navigate = useNavigate();
  const chat = useChatContext();

  useEffect(() => {
    chat.startChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBackToLanding = () => {
    chat.stopChat();
    navigate('/');
  };

  return (
    <VideoChat
      status={chat.status}
      STATUS={chat.STATUS}
      messages={chat.messages}
      onlineCount={chat.onlineCount}
      micEnabled={chat.micEnabled}
      camEnabled={chat.camEnabled}
      connectionState={chat.connectionState}
      localVideoRef={chat.localVideoRef}
      remoteVideoRef={chat.remoteVideoRef}
      onStart={chat.startChat}
      onSkip={chat.skipUser}
      onStop={chat.stopChat}
      onSendMessage={chat.sendMessage}
      onToggleMic={chat.toggleMic}
      onToggleCam={chat.toggleCam}
      onReport={chat.reportUser}
      onBackToLanding={handleBackToLanding}
    />
  );
}
