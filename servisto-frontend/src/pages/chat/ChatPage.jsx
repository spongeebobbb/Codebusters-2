import { useEffect, useState, useRef } from 'react';
import toast from 'react-hot-toast';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useSocketStore } from '@/store/socketStore';
import { getMyConversations, getMessagesForConversation, sendMessage } from '@/api/chatService';
import { format } from 'date-fns';
import { Send } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

// Helper to get the other participant in a 1-on-1 chat
const getOtherParticipant = (participants, currentUserId) => {
    return participants.find(p => p._id !== currentUserId);
};

// --- Sub-components for the Chat Page ---

function ConversationList({ conversations, selectedConvId, onSelect }) {
    const { user: currentUser } = useAuthStore();
    return (
        <div className="flex flex-col gap-2 p-2">
            {conversations.map(conv => {
                const otherUser = getOtherParticipant(conv.participants, currentUser._id);
                return (
                    <button
                        key={conv._id}
                        onClick={() => onSelect(conv._id)}
                        className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-left text-muted-foreground transition-all hover:bg-muted hover:text-primary",
                            selectedConvId === conv._id && "bg-muted text-primary"
                        )}
                    >
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={otherUser?.avatarUrl} />
                            <AvatarFallback>{otherUser?.name?.[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 truncate">
                            <p className="font-semibold">{otherUser?.name}</p>
                            <p className="text-xs truncate">{conv.serviceRequest?.title || "General Chat"}</p>
                        </div>
                    </button>
                )
            })}
        </div>
    )
}

function MessageBubble({ message, isOwnMessage }) {
    return (
        <div className={cn("flex items-end gap-2", isOwnMessage ? "justify-end" : "justify-start")}>
            <div className={cn(
                "max-w-xs rounded-lg px-3 py-2 md:max-w-md",
                isOwnMessage ? "bg-primary text-primary-foreground" : "bg-muted"
            )}>
                <p className="text-sm">{message.content}</p>
                <p className="mt-1 text-right text-xs text-muted-foreground/80">
                    {format(new Date(message.createdAt), 'p')}
                </p>
            </div>
        </div>
    )
}

function ChatWindow({ conversationId }) {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const { user: currentUser } = useAuthStore();
    const { socket } = useSocketStore();
    const messagesEndRef = useRef(null);

    // Effect for fetching messages initially
    useEffect(() => {
        if (!conversationId) return;
        const fetchMessages = async () => {
            try {
                setIsLoading(true);
                const msgs = await getMessagesForConversation(conversationId);
                setMessages(msgs);
            } catch (error) {
                console.error("Failed to load messages:", error);
                toast.error("Failed to load messages.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchMessages();
    }, [conversationId]);
    
    // Effect for handling incoming real-time messages
    useEffect(() => {
        if (!socket) return;
        
        const handleNewMessage = (incomingMessage) => {
            // Only add message if it belongs to the current conversation
            if (incomingMessage.conversation === conversationId) {
                setMessages(prev => [...prev, incomingMessage]);
            }
        };

        socket.on('messageReceived', handleNewMessage);
        
        return () => {
            socket.off('messageReceived', handleNewMessage);
        };
    }, [socket, conversationId]);
    
    // Effect for auto-scrolling to the bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !conversationId) return;

        // Optimistic UI update: add message immediately
        const optimisticId = Date.now().toString();
        const messageData = {
            _id: optimisticId,
            sender: currentUser,
            content: newMessage,
            createdAt: new Date().toISOString(),
            conversation: conversationId,
        };
        setMessages(prev => [...prev, messageData]);
        const messageContent = newMessage;
        setNewMessage('');

        try {
            // Send message to backend
            const sentMessage = await sendMessage(conversationId, messageContent);
            
            // Replace optimistic message with real one from backend
            setMessages(prev => prev.map(msg => msg._id === optimisticId ? sentMessage : msg));

        } catch (error) {
            console.error("Failed to send message:", error);
            toast.error("Failed to send message.");
            // Remove optimistic message on failure
            setMessages(prev => prev.filter(msg => msg._id !== optimisticId));
        }
    };
    
    if (isLoading) return <div className="p-4">Loading messages...</div>
    if (!conversationId) return <div className="flex h-full items-center justify-center"><p>Select a conversation to start chatting.</p></div>

    return (
        <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(msg => (
                    <MessageBubble key={msg._id} message={msg} isOwnMessage={msg.sender._id === currentUser._id} />
                ))}
                <div ref={messagesEndRef} />
            </div>
            <div className="border-t p-4">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        autoComplete="off"
                    />
                    <Button type="submit" size="icon" disabled={!newMessage.trim()}>
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </div>
        </div>
    )
}

// --- Main Chat Page Component ---

export function ChatPage() {
    const { conversationId } = useParams(); // Get conversation ID from URL
    const [conversations, setConversations] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                setIsLoading(true);
                const convos = await getMyConversations();
                setConversations(convos);
                // If no conversation is selected via URL, and there are conversations, select the first one.
                if (!conversationId && convos.length > 0) {
                    navigate(`/chat/${convos[0]._id}`, { replace: true });
                }
            } catch (error) {
                console.error("Failed to fetch conversations:", error);
                toast.error("Failed to fetch conversations.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchConversations();
    }, [conversationId, navigate]);

    return (
        <div className="grid h-[calc(100vh-theme(space.16))] grid-cols-1 md:grid-cols-[300px_1fr]">
            <aside className="hidden border-r md:block">
                {isLoading ? <Skeleton className="h-full w-full" /> : <ConversationList conversations={conversations} selectedConvId={conversationId} onSelect={(id) => navigate(`/chat/${id}`)} />}
            </aside>
            <main>
                <ChatWindow conversationId={conversationId} />
            </main>
        </div>
    );
}