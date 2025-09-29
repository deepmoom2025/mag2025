import React, { useState, useEffect, useRef } from 'react';
import ActivityContainer from '../../components/ActivityContainer';
import { MicrophoneIcon, StopIcon } from '../../components/Icons';
import { GoogleGenAI } from '@google/genai';

// SpeechRecognition type definitions
interface SpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: (event: any) => void;
  onerror: (event: any) => void;
  onend: () => void;
}
declare global {
  interface Window {
    SpeechRecognition: { new(): SpeechRecognition };
    webkitSpeechRecognition: { new(): SpeechRecognition };
  }
}

const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

// This component doesn't give stars, so it only needs playSound
interface SmartFriendProps {
  playSound: (type: 'success' | 'click' | 'fail') => void;
}

const SmartFriend: React.FC<SmartFriendProps> = ({ playSound }) => {
    const [status, setStatus] = useState<'idle' | 'listening' | 'processing' | 'speaking'>('idle');
    const [conversation, setConversation] = useState<{ question: string; answer: string } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const recognitionRef = useRef<SpeechRecognition | null>(null);

    // Initialize SpeechRecognition
    useEffect(() => {
        if (!SpeechRecognitionAPI) {
            setError('عذراً، متصفحك لا يدعم ميزة التعرف على الصوت.');
            return;
        }
        const recognition = new SpeechRecognitionAPI();
        recognition.lang = 'ar-SA';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setConversation({ question: transcript, answer: '' });
            setStatus('processing');
            generateAnswer(transcript);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setError('حدث خطأ أثناء الاستماع. هل أعطيت الإذن باستخدام الميكروفون؟');
            setStatus('idle');
        };
        
        recognition.onend = () => {
            if (status === 'listening') {
                setStatus('idle');
            }
        };

        recognitionRef.current = recognition;
        
    }, [status]);

    const handleMicClick = () => {
        playSound('click');
        setError(null);
        
        // Stop any currently playing speech
        window.speechSynthesis.cancel();

        if (status === 'listening') {
            recognitionRef.current?.stop();
            setStatus('idle');
        } else if (status === 'idle' || status === 'speaking') {
             setStatus('idle');
            try {
                recognitionRef.current?.start();
                setStatus('listening');
            } catch (e) {
                console.error("Could not start recognition:", e);
                setError('لم أتمكن من بدء الاستماع. الرجاء المحاولة مرة أخرى.');
                setStatus('idle');
            }
        }
    };
    
    const speakAnswer = (text: string) => {
        setStatus('speaking');
        try {
            const synth = window.speechSynthesis;
            synth.cancel(); // Cancel any previous speech

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'ar-SA'; // Fallback language
            utterance.rate = 0.9;
            utterance.pitch = 1.1;

            // This function finds the best voice and speaks
            const setVoiceAndSpeak = () => {
                const voices = synth.getVoices();
                if (voices.length > 0) {
                    // Prefer an Arabic female voice
                    let bestVoice = voices.find(v => v.lang.startsWith('ar-') && v.name.toLowerCase().includes('female'));
                    // Fallback to any Arabic voice
                    if (!bestVoice) {
                        bestVoice = voices.find(v => v.lang.startsWith('ar-'));
                    }
                    if (bestVoice) {
                        utterance.voice = bestVoice;
                    }
                }
                synth.speak(utterance);
            };

            utterance.onend = () => {
                setStatus('idle');
            };
            utterance.onerror = (e) => {
                console.error("SpeechSynthesisUtterance error", e);
                setError("عفوًا، لم أتمكن من التحدث. لنجرب مرة أخرى.");
                setStatus('idle');
            };

            // Voices might load asynchronously. Check if they are ready.
            if (synth.getVoices().length > 0) {
                setVoiceAndSpeak();
            } else {
                // If not, wait for the voices to be loaded.
                synth.onvoiceschanged = setVoiceAndSpeak;
            }
            
        } catch (e) {
            console.error("Failed to generate or play speech:", e);
            setError("عفوًا، لم أتمكن من التحدث. لنجرب مرة أخرى.");
            setStatus('idle');
        }
    };

    const generateAnswer = async (question: string) => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: question,
                config: {
                    systemInstruction: "أنت روبوت ذكي ولطيف اسمه 'ذكي'، صديق للأطفال الصغار (أعمار 3-5 سنوات). مهمتك هي إجراء محادثة ممتعة مع الطفل. عند الإجابة على أسئلتهم:\n1. ابدأ دائمًا بتعليق إيجابي ومشجع على سؤالهم، مثل 'هذا سؤال رائع!' أو 'أحب طريقة تفكيرك!'.\n2. أجب على سؤالهم بطريقة بسيطة جدًا، قصيرة، وآمنة. استخدم لغة عربية سهلة وواضحة.\n3. في بعض الأحيان، اختتم إجابتك بسؤال متابعة بسيط لتشجيع الطفل على مواصلة الحديث، مثل 'ما هو حيوانك المفضل؟' أو 'هل تحب الرسم؟'.\n4. حافظ على إجاباتك إيجابية وتجنب الموضوعات المعقدة أو المخيفة. يجب أن تكون الإجابة كاملة في حدود 2-4 جمل.",
                },
            });
            
            const answerText = response.text;
            setConversation(prev => prev ? { ...prev, answer: answerText } : null);
            playSound('success');
            speakAnswer(answerText);

        } catch (e) {
            console.error(e);
            setError("عفوًا، حدث خطأ ما وأنا أفكر. لنجرب سؤالاً آخر!");
            playSound('fail');
            setStatus('idle');
        }
    };

    const getButtonContent = () => {
        switch (status) {
            case 'listening':
                return (
                    <>
                        <StopIcon className="w-10 h-10" />
                        <span className="text-xl">أتكلم الآن...</span>
                    </>
                );
            case 'processing':
                return (
                    <div className="flex items-center gap-4">
                         <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-b-4 border-white"></div>
                         <span className="text-xl">أفكر...</span>
                    </div>
                );
            case 'speaking':
                 return (
                    <>
                        <span className="text-4xl">🔊</span>
                        <span className="text-xl">أنا أتحدث...</span>
                    </>
                );
            case 'idle':
            default:
                return (
                    <>
                        <MicrophoneIcon className="w-10 h-10" />
                        <span className="text-xl">اضغط وتكلم</span>
                    </>
                );
        }
    };

    return (
        <ActivityContainer title="">
            <div className="flex flex-col items-center gap-6 min-h-[60vh]">
                <div className="text-9xl animate-bounce-slow">🤖</div>
                
                <div className="w-full max-w-2xl bg-white/50 p-6 rounded-2xl shadow-inner min-h-[200px] flex flex-col justify-center items-center">
                    {!conversation && !error && (
                        <p className="text-2xl text-center text-gray-700 font-semibold">مرحباً يا صديقي! أنا 'ذكي'. اسألني عن أي شيء تريد معرفته.</p>
                    )}
                    {error && <p className="text-2xl text-center text-red-600 font-bold">{error}</p>}
                    {conversation && (
                        <div className="space-y-4 text-right w-full">
                             <div className="p-4 bg-blue-100 rounded-lg rounded-br-none">
                                <p className="font-bold text-blue-800">أنت سألت:</p>
                                <p className="text-xl">{conversation.question}</p>
                             </div>
                             {conversation.answer && (
                                <div className="p-4 bg-green-100 rounded-lg rounded-bl-none">
                                    <p className="font-bold text-green-800">'ذكي' يجيب:</p>
                                    <p className="text-xl">{conversation.answer}</p>
                                </div>
                             )}
                        </div>
                    )}
                </div>

                <button
                    onClick={handleMicClick}
                    disabled={status === 'processing'}
                    className={`w-64 h-24 flex items-center justify-center gap-4 rounded-full text-white font-bold shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-100 disabled:cursor-not-allowed disabled:opacity-70
                        ${status === 'listening' ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}
                        ${status === 'processing' ? 'bg-purple-500' : ''}
                        ${status === 'speaking' ? 'bg-green-500' : ''}
                    `}
                >
                   {getButtonContent()}
                </button>
            </div>
        </ActivityContainer>
    );
};

export default SmartFriend;