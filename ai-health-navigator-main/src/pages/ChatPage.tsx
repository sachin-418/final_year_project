import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, MicOff, Image as ImageIcon, X, Stethoscope } from "lucide-react";
import Navbar from "@/components/Navbar";
import FollowUpPanel from "@/components/FollowUpPanel";
import EmergencyButton from "@/components/EmergencyButton";
import type { ChatMessage } from "@/store/appStore";
import { generateAIResponse, translate } from "@/lib/i18n";
import { analyzeConversation, validateUserInput } from "@/lib/diagnosisEngine";

const CANNED_CHAT_CONTENT: Record<string, Record<string, string>> = {
  en: {
    voice: "I have been experiencing headache and mild fever for 2 days",
    image: "Please analyze this image",
  },
  hi: {
    voice: "मुझे 2 दिनों से सिरदर्द और हल्का बुखार हो रहा है",
    image: "कृपया इस छवि का विश्लेषण करें",
  },
  ta: {
    voice: "எனக்கு 2 நாட்களாக தலைவலி மற்றும் லேசான காய்ச்சல் உள்ளது",
    image: "தயவுசெய்து இந்த படத்தை பகுப்பாய்வு செய்யவும்",
  },
  te: {
    voice: "నాకు 2 రోజులుగా తలనొప్పి మరియు స్వల్ప జ్వరం ఉంది",
    image: "దయచేసి ఈ చిత్రాన్ని విశ్లేషించండి",
  },
  bn: {
    voice: "গত 2 দিন ধরে আমার মাথাব্যথা এবং হালকা জ্বর আছে",
    image: "দয়া করে এই ছবিটি বিশ্লেষণ করুন",
  },
  mr: {
    voice: "मला 2 दिवसांपासून डोकेदुखी आणि सौम्य ताप आहे",
    image: "कृपया या प्रतिमेचे विश्लेषण करा",
  },
  kn: {
    voice: "ನನಗೆ 2 ದಿನಗಳಿಂದ ತಲೆನೋವು ಮತ್ತು ಸ್ವಲ್ಪ ಜ್ವರ ಇದೆ",
    image: "ದಯವಿಟ್ಟು ಈ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
  },
  es: {
    voice: "He tenido dolor de cabeza y fiebre leve durante 2 días",
    image: "Por favor analiza esta imagen",
  },
  fr: {
    voice: "J'ai mal à la tête et une légère fièvre depuis 2 jours",
    image: "Veuillez analyser cette image",
  },
};

const getChatPrompt = (language: string, kind: "voice" | "image") => {
  const resolvedLanguage = language in CANNED_CHAT_CONTENT ? language : "en";
  return CANNED_CHAT_CONTENT[resolvedLanguage][kind];
};

const CANONICAL_CHAT_PROMPTS = new Set(
  Object.values(CANNED_CHAT_CONTENT).flatMap((prompts) => Object.values(prompts)),
);

const getVisibleMessageContent = (msg: ChatMessage, currentLanguage: string) => {
  if (msg.role === "assistant" && msg.responseMode === "diagnosis") {
    return msg.content;
  }

  if (msg.role === "assistant") {
    return generateAIResponse(msg.sourceContent ?? msg.content, currentLanguage);
  }

  if (CANONICAL_CHAT_PROMPTS.has(msg.content)) {
    return msg.type === "voice" ? getChatPrompt(currentLanguage, "voice") : getChatPrompt(currentLanguage, "image");
  }

  return msg.content;
};

export default function ChatPage() {
  const navigate = useNavigate();
  const { chatMessages, addChatMessage, clearChat, checkupResult, setCheckupResult, language } = useAppContext();
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);


  const scrollToBottom = () => {
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const sendMessage = (content: string, type: "text" | "voice" | "image" = "text", imageUrl?: string) => {
    const lastMessage = chatMessages.at(-1);
    const shouldResetDiagnosisThread =
      lastMessage?.role === "assistant" &&
      lastMessage.responseMode === "diagnosis" &&
      lastMessage.content.includes("Top 3 predictions:");

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content,
      type,
      imageUrl,
      timestamp: new Date(),
      sourceContent: content,
      sourceLanguage: language,
    };

    if (shouldResetDiagnosisThread) {
      clearChat();
      setCheckupResult(null);
    }

    addChatMessage(userMsg);

    // Mock AI response
    setTimeout(() => {
      const conversation = shouldResetDiagnosisThread ? [userMsg] : [...chatMessages, userMsg];
      void analyzeConversation(conversation, language).then((analysis) => {
        const aiMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: analysis.assistantReply,
          type: "text",
          timestamp: new Date(),
          sourceContent: content,
          sourceLanguage: language,
          responseMode: "diagnosis",
        };
        addChatMessage(aiMsg);
        // Save the checkup result so the UI can show follow-up history to user and doctor
        setCheckupResult(analysis.checkupResult ?? null);
        scrollToBottom();
      });
    }, 1200);

    setInput("");
    setUploadedImage(null);
    scrollToBottom();
  };

  const handleSend = () => {
    if (!input.trim() && !uploadedImage) return;
    if (!uploadedImage) {
      const validation = validateUserInput(input);
      if (!validation.valid) {
        // If it's just a greeting (e.g., "hi"), silently ignore without creating
        // a new assistant message. Otherwise prompt the user to enter symptoms.
        if (validation.isGreeting) {
          setInput("");
          return;
        }

        const aiMsg: ChatMessage = {
          id: (Date.now() + 2).toString(),
          role: "assistant",
          content: validation.reason ?? "Please enter your symptoms (e.g., fever, cough).",
          type: "text",
          timestamp: new Date(),
          responseMode: "diagnosis",
        };
        addChatMessage(aiMsg);
        setInput("");
        scrollToBottom();
        return;
      }
    }
    if (uploadedImage) {
      sendMessage(input || "Please analyze this image", "image", uploadedImage);
    } else {
      sendMessage(input);
    }
  };

  const handleVoice = () => {
    if (isRecording) {
      setIsRecording(false);
      sendMessage("I have been experiencing headache and mild fever for 2 days", "voice");
    } else {
      setIsRecording(true);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <div className="flex-1 container mx-auto px-4 py-4 flex flex-col max-w-2xl">
        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          {chatMessages.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <div className="mx-auto mb-4 h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center">
                <Stethoscope className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{translate(language, "aiHealthAssistant")}</h3>
              <p className="text-muted-foreground max-w-md mx-auto text-sm">
                {translate(language, "describeSymptoms")}
              </p>
            </motion.div>
          )}

          <AnimatePresence>
            {chatMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.role === "user"
                    ? "gradient-primary text-primary-foreground"
                    : "glass-card"
                }`}>
                  {msg.imageUrl && (
                    <img src={msg.imageUrl} alt="Upload" className="rounded-lg mb-2 max-h-48 w-auto" />
                  )}
                  {msg.type === "voice" && (
                    <div className="flex items-center gap-2 mb-1">
                      <Mic className="h-3 w-3" />
                      <span className="text-xs opacity-75">{translate(language, "voiceMessage")}</span>
                    </div>
                  )}
                  <p className="text-sm leading-relaxed">{getVisibleMessageContent(msg, language)}</p>
                  <span className={`text-[10px] mt-1 block ${msg.role === "user" ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={chatEndRef} />

          {/* Follow-up Q&A expandable panel (shows after a diagnosis run) */}
          {checkupResult?.followUpHistory && checkupResult.followUpHistory.length > 0 && (
            <div className="px-3 py-2">
              <FollowUpPanel history={checkupResult.followUpHistory} />
            </div>
          )}
        </div>

        {/* Post-prediction actions: show after Top 3 predictions */}
        {(() => {
          const lastAssistant = [...chatMessages].reverse().find((m) => m.role === "assistant" && m.responseMode === "diagnosis");
          const showPostOptions = Boolean(lastAssistant && lastAssistant.content.includes("Top 3 predictions:"));

          if (showPostOptions) {
            return (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-3 flex justify-center gap-3">
                <button onClick={() => navigate("/checkup")}
                  className="gradient-success text-primary-foreground px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  🩺 {translate(language, "startDiagnosis")}
                </button>
                <button onClick={() => { clearChat(); setCheckupResult(null); setInput(""); }}
                  className="bg-muted px-6 py-3 rounded-xl text-foreground font-semibold shadow-sm hover:shadow-md transition-all">
                  Enter new symptoms
                </button>
              </motion.div>
            );
          }

          if (chatMessages.length >= 2) {
            return (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-3 flex justify-center">
                <button onClick={() => navigate("/checkup")}
                  className="gradient-success text-primary-foreground px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  🩺 {translate(language, "startDiagnosis")}
                </button>
              </motion.div>
            );
          }

          return null;
        })()}

        {/* Voice recording indicator */}
        <AnimatePresence>
          {isRecording && (
            <motion.div
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              className="flex items-center justify-center gap-3 py-4">
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div key={i} className="w-1 bg-destructive rounded-full"
                    animate={{ height: [8, 24, 8] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} />
                ))}
              </div>
              <span className="text-sm text-destructive font-medium">{translate(language, "listening")}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Image preview */}
        {uploadedImage && (
          <div className="relative inline-block mb-2">
            <img src={uploadedImage} alt="Preview" className="h-20 rounded-lg border border-border" />
            <button onClick={() => setUploadedImage(null)}
              className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center">
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Input area */}
        <div className="glass-card p-3 flex items-center gap-2">
          <button onClick={() => fileRef.current?.click()} className="p-2.5 rounded-lg hover:bg-muted transition-colors">
            <ImageIcon className="h-5 w-5 text-muted-foreground" />
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

          <input
            type="text"
            placeholder={translate(language, "describeSymptoms")}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-sm"
          />

          <button onClick={handleVoice}
            className={`p-2.5 rounded-lg transition-colors ${isRecording ? "bg-destructive/10 text-destructive" : "hover:bg-muted text-muted-foreground"}`}>
            {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>

          <button onClick={handleSend}
            className="gradient-primary p-2.5 rounded-lg text-primary-foreground">
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>

      <EmergencyButton />
    </div>
  );
}
