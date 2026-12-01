
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ChatMessage } from '../types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

const getBotResponse = (message: string): string => {
    const text = message.toLowerCase();

    if (/^(hi|hello|hey|hii|good morning|good evening)\b/.test(text)) {
        return "Hey! 🌸 Welcome to NeoSkin! I'm your skincare and haircare companion. Ask me anything about skincare, haircare or beauty routines.";
    }

    if (text.includes('thank')) {
        return "You're welcome! 💚 Keep taking care of yourself. Remember, consistency is the key to healthy skin and hair!";
    }

    if (text.includes('acne') || text.includes('pimple') || text.includes('breakout')) {
        return "🌿 **Tips for acne-prone skin:**\n\n• Cleanse your face gently twice a day.\n• Look for non-comedogenic products.\n• Ingredients like salicylic acid may help with clogged pores.\n• Avoid picking or squeezing pimples.\n• Use sunscreen every morning.\n\nIf acne is painful, severe or persistent, consult a dermatologist.";
    }

    if (text.includes('dry skin') || text.includes('dryness')) {
        return "💧 **Tips for dry skin:**\n\n• Use a gentle, hydrating cleanser.\n• Apply moisturiser while your skin is slightly damp.\n• Look for ingredients like ceramides, glycerin and hyaluronic acid.\n• Avoid very hot water.\n• Apply sunscreen every morning.";
    }

    if (text.includes('oily skin') || text.includes('oiliness')) {
        return "🌿 **Tips for oily skin:**\n\n• Use a gentle cleanser twice daily.\n• Choose lightweight, non-comedogenic moisturiser.\n• Consider salicylic acid if you have clogged pores.\n• Avoid over-washing your face.\n• Use an oil-free sunscreen.";
    }

    if (text.includes('sensitive skin') || text.includes('irritation')) {
        return "🌸 **Tips for sensitive skin:**\n\n• Choose fragrance-free, gentle products.\n• Introduce one new product at a time.\n• Patch-test new products.\n• Avoid harsh scrubs and too many active ingredients.\n• Use a simple moisturiser and sunscreen.\n\nStop using any product that causes persistent irritation.";
    }

    if (text.includes('skin type') || text.includes('combination skin')) {
        return "✨ **Common skin types:**\n\n• Normal: Generally balanced skin.\n• Oily: Excess shine, especially around the T-zone.\n• Dry: Tightness or flaky areas.\n• Combination: Oily T-zone with normal or dry cheeks.\n• Sensitive: Easily irritated skin.\n\nYour skin type can change with weather, age and other factors.";
    }

    if (text.includes('sunscreen') || text.includes('spf') || text.includes('sun protection')) {
        return "☀️ **Sunscreen tips:**\n\n• Choose broad-spectrum SPF 30 or higher.\n• Apply generously to exposed skin.\n• Apply before going outdoors.\n• Reapply approximately every two hours outdoors, and after swimming or sweating.\n• Remember your neck, ears and hands!";
    }

    if (text.includes('moistur') || text.includes('hydration')) {
        return "💧 **Moisturising tips:**\n\n• Apply moisturiser after cleansing.\n• Glycerin and hyaluronic acid help attract water.\n• Ceramides help support the skin barrier.\n• Choose a texture suitable for your skin type.\n• Moisturise consistently, even if your skin is oily.";
    }

    if (text.includes('hair fall') || text.includes('hair loss') || text.includes('hairfall')) {
        return "💜 **Hair fall care tips:**\n\n• Avoid tight hairstyles and excessive heat styling.\n• Use a gentle shampoo and conditioner.\n• Eat a balanced diet with adequate protein and nutrients.\n• Avoid rough brushing when hair is wet.\n• Get enough sleep.\n\nSudden, excessive or persistent hair loss should be assessed by a dermatologist.";
    }

    if (text.includes('dandruff') || text.includes('flaky scalp')) {
        return "🌿 **Dandruff care tips:**\n\n• Consider an anti-dandruff shampoo containing ketoconazole, zinc pyrithione or selenium sulfide, where available.\n• Follow the product instructions.\n• Avoid scratching your scalp.\n• Wash your scalp regularly.\n\nIf dandruff persists or your scalp becomes painful, consult a dermatologist.";
    }

    if (text.includes('hair growth') || text.includes('grow hair') || text.includes('long hair')) {
        return "🌱 **Healthy hair growth habits:**\n\n• Eat a balanced diet with sufficient protein.\n• Avoid excessive heat and chemical treatments.\n• Trim damaged ends when needed.\n• Handle wet hair gently.\n• Maintain a healthy scalp.\n\nHair growth takes time. No product can guarantee rapid growth.";
    }

    if (text.includes('shampoo') || text.includes('conditioner')) {
        return "🧴 **Hair washing tips:**\n\n• Choose shampoo according to your scalp needs.\n• Focus shampoo on the scalp.\n• Apply conditioner mainly to the lengths and ends.\n• Rinse thoroughly.\n• Adjust washing frequency according to your scalp and hair.";
    }

    if (text.includes('routine') || text.includes('daily skincare')) {
        return "🌸 **A simple daily skincare routine:**\n\n☀️ MORNING\n1. Gentle cleanser.\n2. Moisturiser.\n3. Broad-spectrum SPF 30+ sunscreen.\n\n🌙 NIGHT\n1. Gentle cleanser.\n2. Suitable treatment, if needed.\n3. Moisturiser.\n\nStart simple and introduce new products gradually.";
    }

    if (text.includes('glow') || text.includes('glowing skin')) {
        return "✨ **Healthy skin habits:**\n\n• Follow a consistent skincare routine.\n• Wear sunscreen daily.\n• Stay hydrated.\n• Get enough sleep.\n• Eat a balanced diet.\n• Avoid harsh products and excessive exfoliation.\n\nHealthy skin takes time. Focus on skin health rather than instant results.";
    }

    if (text.includes('dark circle') || text.includes('under eye')) {
        return "🌸 **Under-eye care tips:**\n\n• Get sufficient sleep.\n• Use sunscreen around the eye area carefully.\n• Avoid rubbing your eyes.\n• Use a gentle moisturiser suitable for the area.\n• Consider allergies and other possible causes.\n\nPersistent or sudden changes should be checked by a healthcare professional.";
    }

    if (text.includes('product') || text.includes('ingredient')) {
        return "🧴 **Choosing skincare products:**\n\n• Identify your skin type and main concern.\n• Check the ingredient list.\n• Choose products suited to your skin.\n• Patch-test new products.\n• Introduce one product at a time.\n\nRemember: expensive products aren't always better!";
    }

    if (text.includes('makeup')) {
        return "💄 **Makeup and skin tips:**\n\n• Start with clean, moisturised skin.\n• Use sunscreen underneath daytime makeup.\n• Choose products suitable for your skin type.\n• Remove makeup gently before sleeping.\n• Clean your makeup brushes regularly.";
    }

    return "🌸 That's an interesting question!\n\nI can help with:\n\n• Skincare and skin types\n• Acne and pimples\n• Sunscreen and moisturisers\n• Hair fall and hair growth\n• Dandruff and scalp care\n• Daily skincare routines\n• Product ingredients\n\nTry asking me one of these topics!";
};

const initialBotMessage: ChatMessage = {
    role: 'model',
    text: "Hey! 🌸 Welcome to NeoSkin!\n\nI'm your personal skincare and haircare companion. I can help you with simple beauty tips, skincare routines and haircare guidance.\n\nWhat would you like to know today? 💚",
    citations: []
};

const ChatInterface: React.FC<{ isMuted?: boolean }> = () => {
    const { t, i18n } = useTranslation();

    const [messages, setMessages] = useState<ChatMessage[]>([
        initialBotMessage
    ]);

    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth'
        });
    }, [messages, isLoading]);

    useEffect(() => {
        setMessages([{
            ...initialBotMessage,
            text: t('aiAssistant.initialMessage')
        }]);
    }, [i18n.language, t]);

    const sendMessage = (messageText: string) => {
        if (!messageText.trim() || isLoading) return;

        const userMessage: ChatMessage = {
            role: 'user',
            text: messageText.trim(),
            citations: []
        };

        setMessages(previous => [...previous, userMessage]);
        setInput('');
        setIsLoading(true);

        // Local predefined chatbot response. No API or internet required.
        window.setTimeout(() => {
            const response = getBotResponse(messageText);

            const botMessage: ChatMessage = {
                role: 'model',
                text: response,
                citations: []
            };

            setMessages(previous => [...previous, botMessage]);
            setIsLoading(false);
        }, 650);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage(input);
    };

    const suggestions = [
        'How do I reduce acne?',
        'Suggest a skincare routine',
        'How to control hair fall?',
        'Best tips for oily skin'
    ];

    const clearChat = () => {
        setMessages([initialBotMessage]);
        setInput('');
        setIsLoading(false);
    };

    return (
        <div className="flex h-[650px] min-h-[500px] flex-col overflow-hidden rounded-2xl bg-white dark:bg-gray-900">

            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-[#e5eee5] bg-[#f7faf5] p-4 dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dcebd9] text-2xl">
                        🌸
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800 dark:text-gray-100">
                            NeoSkin Assistant
                        </h3>
                        <p className="flex items-center gap-1.5 text-xs text-green-600">
                            <span className="h-2 w-2 rounded-full bg-green-500" />
                            Online · Ready to help
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={clearChat}
                    className="rounded-full px-3 py-2 text-xs font-semibold text-gray-500 transition hover:bg-gray-200 hover:text-gray-800 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                    ↻ Clear chat
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-5 overflow-y-auto bg-[#fcfdfb] p-4 sm:p-6 dark:bg-gray-900">

                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`flex items-start gap-2 ${
                            message.role === 'user'
                                ? 'justify-end'
                                : 'justify-start'
                        }`}
                    >
                        {message.role === 'model' && (
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#dcebd9] text-sm">
                                🌸
                            </div>
                        )}

                        <div
                            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 shadow-sm sm:max-w-[75%] ${
                                message.role === 'user'
                                    ? 'rounded-br-sm bg-[#557c62] text-white'
                                    : 'rounded-bl-sm border border-[#e5eee5] bg-white text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200'
                            }`}
                        >
                            <p className="whitespace-pre-wrap">
                                {message.text}
                            </p>
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#dcebd9]">
                            🌸
                        </div>

                        <div className="rounded-2xl rounded-bl-sm border border-[#e5eee5] bg-white px-5 py-3 dark:border-gray-700 dark:bg-gray-800">
                            <div className="flex gap-1.5">
                                <span className="h-2 w-2 animate-bounce rounded-full bg-[#789b7d]" />
                                <span className="h-2 w-2 animate-bounce rounded-full bg-[#789b7d] [animation-delay:150ms]" />
                                <span className="h-2 w-2 animate-bounce rounded-full bg-[#789b7d] [animation-delay:300ms]" />
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length === 1 && (
                <div className="border-t border-[#edf0eb] bg-white px-4 pt-4 dark:border-gray-700 dark:bg-gray-900">
                    <p className="mb-3 text-xs font-bold text-gray-500">
                        TRY ASKING
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {suggestions.map(suggestion => (
                            <button
                                key={suggestion}
                                type="button"
                                onClick={() => sendMessage(suggestion)}
                                className="rounded-full border border-[#dce8da] bg-[#f5f8f3] px-3 py-2 text-xs font-medium text-[#557c62] transition hover:bg-[#e8f0e5] dark:border-gray-700 dark:bg-gray-800 dark:text-[#c5dfc7]"
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Message Input */}
            <div className="border-t border-[#e5eee5] bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                <form
                    onSubmit={handleSubmit}
                    className="flex items-center gap-2"
                >
                    <Input
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        placeholder={t('aiAssistant.placeholder')}
                        disabled={isLoading}
                        className="min-w-0 flex-1 rounded-full"
                    />

                    <Button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-0"
                        aria-label="Send message"
                    >
                        <SendIcon />
                    </Button>
                </form>

                <p className="mt-2 text-center text-[10px] text-gray-400">
                    NeoSkin Assistant · General skincare information, not medical diagnosis
                </p>
            </div>
        </div>
    );
};

function SendIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
    );
}

export { ChatInterface };
