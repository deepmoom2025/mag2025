import React, { useState, useCallback, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import ActivityContainer from '../../components/ActivityContainer';

// Spinner component for loading state
const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center">
    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500"></div>
  </div>
);

// This component doesn't give stars, so it only needs playSound
interface StoryTimeProps {
  playSound: (type: 'success' | 'click' | 'fail') => void;
}

const STORY_TOPICS = [
    { id: 'animal', emoji: '🦊', title: 'حيوان لطيف', prompt: 'عن حيوان لطيف ومغامراته في الغابة.' },
    { id: 'space', emoji: '🚀', title: 'مغامرة في الفضاء', prompt: 'عن طفل يسافر في صاروخ لاستكشاف الكواكب والنجوم.' },
    { id: 'magic', emoji: '✨', title: 'صداقة سحرية', prompt: 'عن صداقة بين طفل وكائن سحري لطيف.' },
    { id: 'sea', emoji: '🐠', title: 'تحت البحر', prompt: 'عن أسرار ومغامرات الكائنات البحرية الملونة.' },
];

const StoryTime: React.FC<StoryTimeProps> = ({ playSound }) => {
  const [view, setView] = useState<'selection' | 'generating' | 'story'>('selection');
  const [story, setStory] = useState<string | null>(null);
  const [storyTitle, setStoryTitle] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [speechStatus, setSpeechStatus] = useState<'idle' | 'speaking'>('idle');

  // Cleanup speech synthesis on component unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);
  
  const generateStory = useCallback(async (topic: typeof STORY_TOPICS[0]) => {
    playSound('click');
    setView('generating');
    setLoadingMessage(`أفكر في قصة رائعة عن ${topic.title}...`);
    setError(null);
    setStory(null);
    setImageUrl(null);
    setStoryTitle(topic.title);
    window.speechSynthesis.cancel();
    setSpeechStatus('idle');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

      const storyResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `احكِ لي قصة قصيرة ومبتكرة ${topic.prompt} ثم قم بإنشاء وصف من جملة واحدة لهذه القصة لاستخدامه كأمر لتوليد صورة فنية.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    storyText: { type: Type.STRING, description: 'القصة المكتوبة بالكامل.' },
                    imagePrompt: { type: Type.STRING, description: 'وصف موجز باللغة الإنجليزية لتوليد صورة فنية تعبر عن القصة. يجب أن يكون الوصف بسيطًا ومناسبًا للأطفال، مثل "A cute fox reading a book under a tree, cartoon style".' }
                }
            },
            systemInstruction: "أنت راوي قصص محترف للأطفال الصغار (أعمار 3-5 سنوات). يجب أن تكون قصصك بسيطة جدًا، قصيرة، ممتعة، إيجابية، وتحتوي على شخصيات حيوانات لطيفة أو أطفال. استخدم لغة عربية سهلة وواضحة ومناسبة لهذا العمر. يجب أن تكون القصة سعيدة دائمًا.",
        },
      });

      const storyData = JSON.parse(storyResponse.text);
      const { storyText, imagePrompt } = storyData;
      
      if (!storyText || !imagePrompt) {
        throw new Error("لم يتمكن الذكاء الاصطناعي من إنشاء القصة أو وصف الصورة.");
      }

      setStory(storyText);
      setLoadingMessage('والآن، أرسم صورة للقصة...');

      const imageResponse = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: imagePrompt,
        config: { numberOfImages: 1, outputMimeType: 'image/jpeg', aspectRatio: '1:1' },
      });

      const base64ImageBytes: string = imageResponse.generatedImages[0].image.imageBytes;
      const generatedImageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
      setImageUrl(generatedImageUrl);

      setView('story');
      playSound('success');

    } catch (e) {
      console.error(e);
      setError("عفوًا، حدث خطأ أثناء إنشاء القصة المصورة. الرجاء المحاولة مرة أخرى.");
      playSound('fail');
      setView('story'); // Go to story view to show error and "try again" button
    }
  }, [playSound]);

  const handleReadAloud = () => {
    if (story && speechStatus !== 'speaking') {
        playSound('click');
        try {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(story);
            utterance.lang = 'ar-SA';
            utterance.rate = 0.9;
            utterance.onstart = () => setSpeechStatus('speaking');
            utterance.onend = () => setSpeechStatus('idle');
            utterance.onerror = () => {
                setSpeechStatus('idle');
                setError("عفوًا، لم أتمكن من قراءة القصة.");
            }
            window.speechSynthesis.speak(utterance);
        } catch (e) {
            setError("عفوًا، متصفحك لا يدعم قراءة النصوص.");
        }
    }
  };

  const handleStopReading = () => {
    playSound('click');
    window.speechSynthesis.cancel();
    setSpeechStatus('idle');
  };
  
  const handleNewStory = () => {
    playSound('click');
    setView('selection');
    setStory(null);
    setImageUrl(null);
    setError(null);
    setStoryTitle('');
    window.speechSynthesis.cancel();
    setSpeechStatus('idle');
  };

  const handlePrint = () => {
    playSound('click');
    window.print();
  };

  const renderContent = () => {
    switch (view) {
        case 'generating':
            return (
                <div className="flex flex-col items-center gap-4">
                    <LoadingSpinner />
                    <p className="text-2xl text-blue-700 font-semibold animate-pulse">{loadingMessage}</p>
                </div>
            );
        case 'story':
            return (
                 <div className="flex flex-col items-center gap-6 w-full max-w-2xl animate-scale-in-center">
                    {error && <p className="text-2xl text-red-500 font-bold">{error}</p>}
                    
                    <div className="printable-story w-full">
                        {storyTitle && <h2 className="text-4xl font-bold text-center mb-4">{storyTitle}</h2>}
                        {imageUrl && (
                            <img 
                                src={imageUrl} 
                                alt="صورة توضيحية للقصة" 
                                className="w-full max-w-md mx-auto rounded-2xl shadow-lg border-4 border-white"
                            />
                        )}
                        {story && (
                            <div className="bg-white/80 p-6 rounded-2xl shadow-inner w-full mt-4 story-text-container">
                                <p className="text-2xl leading-relaxed text-right whitespace-pre-wrap font-semibold">{story}</p>
                            </div>
                        )}
                    </div>
                    
                    <div className="mt-4 flex flex-wrap justify-center items-center gap-4 no-print">
                        {story && (
                           <>
                            {speechStatus !== 'speaking' ? (
                                <button onClick={handleReadAloud} className="bg-green-500 text-white font-bold text-lg px-6 py-3 rounded-full shadow-md hover:bg-green-600 transition-transform active:scale-95 flex items-center gap-2">
                                    <span>▶️</span> اقرأ لي القصة
                                </button>
                            ) : (
                                <button onClick={handleStopReading} className="bg-red-500 text-white font-bold text-lg px-6 py-3 rounded-full shadow-md hover:bg-red-600 transition-transform active:scale-95 flex items-center gap-2">
                                    <span>⏹️</span> إيقاف
                                </button>
                            )}
                            <button onClick={handlePrint} className="bg-sky-500 text-white font-bold text-lg px-6 py-3 rounded-full shadow-md hover:bg-sky-600 transition-transform active:scale-95 flex items-center gap-2">
                                <span>🖨️</span> طباعة
                            </button>
                            <button onClick={handlePrint} className="bg-orange-500 text-white font-bold text-lg px-6 py-3 rounded-full shadow-md hover:bg-orange-600 transition-transform active:scale-95 flex items-center gap-2">
                                <span>📄</span> تحميل PDF
                            </button>
                           </>
                        )}
                        <button onClick={handleNewStory} className="bg-purple-500 text-white font-bold text-lg px-6 py-3 rounded-full transition-all duration-150 border-b-4 border-purple-700 hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 active:brightness-95 flex items-center gap-2">
                            <span>🔄</span> اختر قصة أخرى
                        </button>
                    </div>
                </div>
            );
        case 'selection':
        default:
            return (
                <div className="flex flex-col items-center gap-6 animate-scale-in-center">
                    <p className="text-3xl font-bold text-gray-700">عن ماذا تريد أن تكون قصتك اليوم؟</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {STORY_TOPICS.map(topic => (
                            <button
                                key={topic.id}
                                onClick={() => generateStory(topic)}
                                className="bg-pink-500 text-white font-bold text-xl p-4 rounded-2xl transition-all duration-150 border-b-8 border-pink-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 flex flex-col items-center justify-center gap-2 aspect-square"
                            >
                                <span className="text-5xl">{topic.emoji}</span>
                                <span>{topic.title}</span>
                            </button>
                        ))}
                    </div>
                </div>
            );
    }
  };

  return (
    <ActivityContainer title="وقت القصة المصورة">
      <div className="text-center p-4 min-h-[60vh] flex flex-col justify-center items-center">
        {renderContent()}
      </div>
    </ActivityContainer>
  );
};

export default StoryTime;