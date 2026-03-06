import { useState, useEffect, useCallback, useRef } from 'react';
import socketService from '../services/socket';
import webrtcService from '../services/webrtc';

const STATUS = {
  IDLE: 'idle',
  SEARCHING: 'searching',
  CONNECTED: 'connected',
  STOPPED: 'stopped',
};

export default function useChat() {
  const [status, setStatus] = useState(STATUS.IDLE);
  const [messages, setMessages] = useState([]);
  const [onlineCount, setOnlineCount] = useState(0);
  const [micEnabled, setMicEnabled] = useState(true);
  const [camEnabled, setCamEnabled] = useState(true);
  const [connectionState, setConnectionState] = useState('new');

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const partnerIdRef = useRef(null);

  // Initialize socket
  useEffect(() => {
    socketService.connect();

    return () => {
      webrtcService.destroy();
      socketService.disconnect();
    };
  }, []);

  // Socket event listeners
  useEffect(() => {
    const socket = socketService.socket;
    if (!socket) return;

    const onOnlineCount = (count) => setOnlineCount(count);

    const onWaiting = () => setStatus(STATUS.SEARCHING);

    const onMatchFound = async ({ role, partnerId }) => {
      partnerIdRef.current = partnerId;
      setStatus(STATUS.CONNECTED);
      setMessages([{ from: 'system', message: 'Connected! Say hello.', timestamp: Date.now() }]);

      webrtcService.createPeerConnection(socketService, partnerId);

      webrtcService.onRemoteStream = (stream) => {
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = stream;
        }
      };

      webrtcService.onConnectionStateChange = (state) => {
        setConnectionState(state);
      };

      if (role === 'initiator') {
        const offer = await webrtcService.createOffer();
        socketService.emit('offer', { offer, to: partnerId });
      }
    };

    const onReceiveOffer = async ({ offer, from }) => {
      const answer = await webrtcService.handleOffer(offer);
      socketService.emit('answer', { answer, to: from });
    };

    const onReceiveAnswer = async ({ answer }) => {
      await webrtcService.handleAnswer(answer);
    };

    const onIceCandidate = async ({ candidate }) => {
      await webrtcService.addIceCandidate(candidate);
    };

    const onReceiveMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    const onPartnerDisconnected = () => {
      webrtcService.cleanup();
      partnerIdRef.current = null;
      setStatus(STATUS.IDLE);
      setConnectionState('new');
      setMessages((prev) => [
        ...prev,
        { from: 'system', message: 'Partner disconnected.', timestamp: Date.now() },
      ]);
    };

    const onChatStopped = () => {
      setStatus(STATUS.STOPPED);
    };

    const onReportReceived = () => {
      setMessages((prev) => [
        ...prev,
        { from: 'system', message: 'Report submitted. Thank you.', timestamp: Date.now() },
      ]);
    };

    socket.on('online_count', onOnlineCount);
    socket.on('waiting', onWaiting);
    socket.on('match_found', onMatchFound);
    socket.on('receive_offer', onReceiveOffer);
    socket.on('receive_answer', onReceiveAnswer);
    socket.on('ice_candidate', onIceCandidate);
    socket.on('receive_message', onReceiveMessage);
    socket.on('partner_disconnected', onPartnerDisconnected);
    socket.on('chat_stopped', onChatStopped);
    socket.on('report_received', onReportReceived);

    return () => {
      socket.off('online_count', onOnlineCount);
      socket.off('waiting', onWaiting);
      socket.off('match_found', onMatchFound);
      socket.off('receive_offer', onReceiveOffer);
      socket.off('receive_answer', onReceiveAnswer);
      socket.off('ice_candidate', onIceCandidate);
      socket.off('receive_message', onReceiveMessage);
      socket.off('partner_disconnected', onPartnerDisconnected);
      socket.off('chat_stopped', onChatStopped);
      socket.off('report_received', onReportReceived);
    };
  }, []);

  const startChat = useCallback(async () => {
    try {
      const stream = await webrtcService.getLocalStream(camEnabled, micEnabled);
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      setStatus(STATUS.SEARCHING);
      setMessages([]);
      socketService.emit('join_queue');
    } catch (err) {
      console.error('Cannot access camera/mic:', err);
    }
  }, [camEnabled, micEnabled]);

  const skipUser = useCallback(() => {
    webrtcService.cleanup();
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
    partnerIdRef.current = null;
    setStatus(STATUS.SEARCHING);
    setMessages([]);
    setConnectionState('new');
    socketService.emit('skip_user');
  }, []);

  const stopChat = useCallback(() => {
    webrtcService.destroy();
    if (localVideoRef.current) localVideoRef.current.srcObject = null;
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
    partnerIdRef.current = null;
    setStatus(STATUS.IDLE);
    setConnectionState('new');
    setMessages([]);
    socketService.emit('stop_chat');
  }, []);

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;
    socketService.emit('send_message', { message: text.trim() });
  }, []);

  const toggleMic = useCallback(() => {
    setMicEnabled((prev) => {
      webrtcService.toggleAudio(!prev);
      return !prev;
    });
  }, []);

  const toggleCam = useCallback(() => {
    setCamEnabled((prev) => {
      webrtcService.toggleVideo(!prev);
      return !prev;
    });
  }, []);

  const reportUser = useCallback((reason) => {
    socketService.emit('report_user', { reason });
  }, []);

  return {
    status,
    STATUS,
    messages,
    onlineCount,
    micEnabled,
    camEnabled,
    connectionState,
    localVideoRef,
    remoteVideoRef,
    startChat,
    skipUser,
    stopChat,
    sendMessage,
    toggleMic,
    toggleCam,
    reportUser,
  };
}
