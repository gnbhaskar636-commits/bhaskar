import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI, Modality, LiveServerMessage, ThinkingLevel } from "@google/genai";
import { Mic, MicOff, Image as ImageIcon, Sparkles, Send, Loader2, RefreshCw, Download, Trash2, AlertCircle, Key, MessageSquare, Users, Globe, Search } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

// --- Types ---
declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

interface ImageResult {
  url: string;
  prompt: string;
}

// --- Helper for Base64 ---
const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

const AILab = () => {
  const [activeTab, setActiveTab] = useState<'voice' | 'chat' | 'community'>('chat');

  return (
    <div className="py-24 px-4 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-24"
      >
        <h2 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter uppercase bg-gradient-to-b from-white to-gray-800 bg-clip-text text-transparent leading-none">
          AI <span className="text-cyan-400">LAB</span>
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-16 text-xl font-medium leading-relaxed">
          Experiment with cutting-edge neural architectures. From real-time voice synthesis to deep community analytics.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center space-x-4 px-10 py-5 rounded-[32px] font-black transition-all group active:scale-95 ${
              activeTab === 'chat' 
                ? 'bg-white text-black shadow-2xl shadow-white/10' 
                : 'bg-white/5 text-gray-500 hover:text-white hover:bg-white/10 border border-white/5'
            }`}
          >
            <MessageSquare size={24} className={activeTab === 'chat' ? '' : 'group-hover:scale-110 transition-transform'} />
            <span className="text-xs uppercase tracking-[0.2em]">Neural Chat</span>
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`flex items-center space-x-4 px-10 py-5 rounded-[32px] font-black transition-all group active:scale-95 ${
              activeTab === 'community' 
                ? 'bg-white text-black shadow-2xl shadow-white/10' 
                : 'bg-white/5 text-gray-500 hover:text-white hover:bg-white/10 border border-white/5'
            }`}
          >
            <Users size={24} className={activeTab === 'community' ? '' : 'group-hover:scale-110 transition-transform'} />
            <span className="text-xs uppercase tracking-[0.2em]">Collective Intel</span>
          </button>
          <button
            onClick={() => setActiveTab('voice')}
            className={`flex items-center space-x-4 px-10 py-5 rounded-[32px] font-black transition-all group active:scale-95 ${
              activeTab === 'voice' 
                ? 'bg-white text-black shadow-2xl shadow-white/10' 
                : 'bg-white/5 text-gray-500 hover:text-white hover:bg-white/10 border border-white/5'
            }`}
          >
            <Mic size={24} className={activeTab === 'voice' ? '' : 'group-hover:scale-110 transition-transform'} />
            <span className="text-xs uppercase tracking-[0.2em]">Sonic Stream</span>
          </button>
        </div>
      </motion.div>

      <div className="glass-panel rounded-[64px] overflow-hidden min-h-[750px] flex flex-col relative z-10 border-white/10 shadow-2xl">
        <AnimatePresence mode="wait">
          {activeTab === 'chat' && <ChatInterface key="chat" />}
          {activeTab === 'community' && <CommunityHub key="community" />}
          {activeTab === 'voice' && <VoiceChat key="voice" />}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- Chat Interface Component ---
const ChatInterface = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [highThinking, setHighThinking] = useState(true);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      if (!chatRef.current) {
        chatRef.current = ai.chats.create({
          model: "gemini-3.1-pro-preview",
          config: {
            systemInstruction: "You are a friendly and intelligent AI assistant for Bhaskar's AI Hub. You excel at daily conversation, providing helpful advice, and explaining complex topics simply. You are engaging, polite, and always aim to provide accurate information.",
            thinkingConfig: highThinking ? { thinkingLevel: ThinkingLevel.HIGH } : undefined,
          },
        });
      }

      const response = await chatRef.current.sendMessage({ message: userMessage });
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'No response.' }]);
    } catch (error: any) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Error: " + error.message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-[600px]"
    >
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
            <MessageSquare size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm">Daily Conversation AI</h3>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Multi-turn Chat Interface</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">High Thinking</span>
          <button
            onClick={() => setHighThinking(!highThinking)}
            className={`w-10 h-5 rounded-full transition-colors relative ${highThinking ? 'bg-cyan-500' : 'bg-white/10'}`}
          >
            <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${highThinking ? 'left-6' : 'left-1'}`} />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
            <Sparkles size={48} className="text-cyan-400" />
            <p className="text-sm max-w-xs">Start a conversation! Ask me anything about AI, life, or just say hello.</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-cyan-500 text-black font-medium' 
                : 'bg-white/5 border border-white/10 text-gray-200'
            }`}>
              <div className="markdown-body text-sm leading-relaxed">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center space-x-2">
              <Loader2 size={16} className="animate-spin text-cyan-400" />
              <span className="text-xs text-gray-500">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-black/40 border-t border-white/10">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="p-3 bg-cyan-500 text-black rounded-xl hover:bg-cyan-400 transition-all disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Community Hub Component ---
const CommunityHub = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [sources, setSources] = useState<{ uri: string, title: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const searchCommunity = async () => {
    if (!query.trim() || loading) return;
    setLoading(true);
    setResponse(null);
    setSources([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Provide detailed information and instructions about community groups related to: ${query}. Focus on how people can communicate and collaborate within these groups.`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      setResponse(result.text || 'No information found.');
      const chunks = result.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        const extractedSources = chunks
          .filter((c: any) => c.web)
          .map((c: any) => ({ uri: c.web.uri, title: c.web.title }));
        setSources(extractedSources);
      }
    } catch (error: any) {
      console.error("Search Error:", error);
      setResponse("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-10 flex flex-col h-full space-y-8"
    >
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex p-4 bg-blue-500/10 rounded-2xl text-blue-400 mb-6">
          <Users size={48} />
        </div>
        <h3 className="text-3xl font-black mb-4 tracking-tighter uppercase">Community Assistant</h3>
        <p className="text-gray-500">
          Get detailed instructions and information about community groups. Powered by Google Search to find the best ways for people to communicate and collaborate.
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchCommunity()}
            placeholder="Search for community groups (e.g., AI developers, Football fans)..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <button
            onClick={searchCommunity}
            disabled={loading || !query.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-blue-500 text-white rounded-xl font-bold text-xs hover:bg-blue-400 transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : 'SEARCH'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {response && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto w-full space-y-6"
          >
            <div className="p-8 bg-white/5 border border-white/10 rounded-[32px]">
              <div className="markdown-body text-gray-300 leading-relaxed">
                <ReactMarkdown>{response}</ReactMarkdown>
              </div>
            </div>

            {sources.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center space-x-2">
                  <Globe size={14} />
                  <span>Sources & References</span>
                </h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  {sources.map((source, i) => (
                    <a
                      key={i}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-black/40 border border-white/5 rounded-xl hover:border-blue-500/50 transition-colors group"
                    >
                      <div className="text-xs font-bold text-blue-400 mb-1 line-clamp-1 group-hover:underline">{source.title}</div>
                      <div className="text-[10px] text-gray-600 truncate">{source.uri}</div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- Voice Chat Component ---
const VoiceChat = () => {
  const [isLive, setIsLive] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sessionRef = useRef<any>(null);
  const audioQueue = useRef<Int16Array[]>([]);
  const isPlaying = useRef(false);

  const startLive = async () => {
    try {
      setError(null);
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      
      const source = audioContextRef.current.createMediaStreamSource(stream);
      processorRef.current = audioContextRef.current.createScriptProcessor(4096, 1, 1);
      
      sessionRef.current = await ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-12-2025",
        callbacks: {
          onopen: () => {
            setIsLive(true);
            setTranscript(prev => [...prev, "System: Connection established. Start speaking!"]);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.modelTurn?.parts[0]?.inlineData?.data) {
              const base64Audio = message.serverContent.modelTurn.parts[0].inlineData.data;
              const binaryString = atob(base64Audio);
              const bytes = new Int16Array(binaryString.length / 2);
              for (let i = 0; i < bytes.length; i++) {
                bytes[i] = (binaryString.charCodeAt(i * 2) | (binaryString.charCodeAt(i * 2 + 1) << 8));
              }
              audioQueue.current.push(bytes);
              playNextInQueue();
            }
            if (message.serverContent?.interrupted) {
              audioQueue.current = [];
              isPlaying.current = false;
            }
          },
          onclose: () => {
            stopLive();
            setTranscript(prev => [...prev, "System: Connection closed."]);
          },
          onerror: (err) => {
            setError("Live API Error: " + err.message);
            stopLive();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "You are a helpful AI assistant in Bhaskar's AI Hub. Keep responses concise and conversational.",
        },
      });

      processorRef.current.onaudioprocess = (e) => {
        if (!sessionRef.current) return;
        const inputData = e.inputBuffer.getChannelData(0);
        const pcmData = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
        }
        const base64Data = btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer)));
        sessionRef.current.sendRealtimeInput({
          audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
        });
      };

      source.connect(processorRef.current);
      processorRef.current.connect(audioContextRef.current.destination);

    } catch (err: any) {
      setError("Failed to start voice chat: " + err.message);
    }
  };

  const playNextInQueue = async () => {
    if (isPlaying.current || audioQueue.current.length === 0 || !audioContextRef.current) return;
    
    isPlaying.current = true;
    const pcmData = audioQueue.current.shift()!;
    const buffer = audioContextRef.current.createBuffer(1, pcmData.length, 16000);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < pcmData.length; i++) {
      channelData[i] = pcmData[i] / 0x7FFF;
    }
    
    const source = audioContextRef.current.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContextRef.current.destination);
    source.onended = () => {
      isPlaying.current = false;
      playNextInQueue();
    };
    source.start();
  };

  const stopLive = () => {
    setIsLive(false);
    sessionRef.current?.close();
    sessionRef.current = null;
    processorRef.current?.disconnect();
    audioContextRef.current?.close();
    audioContextRef.current = null;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-10 flex flex-col items-center justify-center h-full space-y-8"
    >
      <div className="relative">
        <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
          isLive ? 'bg-cyan-500 shadow-[0_0_50px_rgba(6,182,212,0.6)] animate-pulse' : 'bg-white/5 border border-white/10'
        }`}>
          {isLive ? <Mic size={48} className="text-black" /> : <MicOff size={48} className="text-gray-500" />}
        </div>
        {isLive && (
          <div className="absolute -inset-4 border-2 border-cyan-500/30 rounded-full animate-[ping_2s_infinite]" />
        )}
      </div>

      <div className="text-center max-w-md">
        <h3 className="text-2xl font-bold mb-2">{isLive ? 'Listening...' : 'Ready to talk?'}</h3>
        <p className="text-gray-500">
          {isLive 
            ? 'The AI is listening to your voice in real-time. Speak naturally!' 
            : 'Click the button below to start a voice conversation with our Native AI.'}
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/50 text-red-500 rounded-xl flex items-center space-x-2">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <button
        onClick={isLive ? stopLive : startLive}
        className={`px-12 py-4 rounded-full font-bold transition-all ${
          isLive 
            ? 'bg-red-500 text-white hover:bg-red-600' 
            : 'bg-cyan-500 text-black hover:bg-cyan-400'
        }`}
      >
        {isLive ? 'STOP CONVERSATION' : 'START VOICE CHAT'}
      </button>

      <div className="w-full max-w-2xl bg-black/50 border border-white/10 rounded-2xl p-6 h-48 overflow-y-auto font-mono text-xs text-gray-500">
        <div className="mb-2 text-cyan-400 uppercase tracking-widest border-b border-white/5 pb-2">Session Logs</div>
        {transcript.map((line, i) => (
          <div key={i} className="mb-1">{line}</div>
        ))}
        {transcript.length === 0 && <div className="italic">No activity yet...</div>}
      </div>
    </motion.div>
  );
};

export default AILab;
