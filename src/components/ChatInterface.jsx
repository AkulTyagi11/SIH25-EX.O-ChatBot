import { useState, useRef, useEffect } from "react";
import { downloadChatAsPDF } from "./lib/downloadPDF";
import { ScrollArea } from "../components/UI/ScrollArea";
import ChatMessage from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { Button } from "../components/UI/Button";
import { RotateCcw, Download } from "lucide-react";

export default function ChatInterface({
  chatId,
  messages = [],
  onSendMessage,
  onClearChat,
  isGenerating = false,
  onStopGeneration,
  userName = "User",
}) 


{
  const scrollAreaRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    if (autoScroll && scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages, autoScroll]);

  const handleScroll = (e) => {
    const target = e.target;
    const isNearBottom =
      target.scrollHeight - target.scrollTop - target.clientHeight < 100;
    setAutoScroll(isNearBottom);
  };

  if (!chatId) {
    return (
      <div className="flex flex-col flex-1">
        <div className="flex items-center justify-center flex-1 p-8">
          <div className="max-w-md text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary"></div>
            </div>
            <h2 className="text-2xl font-bold text-foreground">Welcome to ARGO AI</h2>
            <p className="mt-2 text-muted-foreground">
              Select a chat to start messaging or create a new one.
            </p>
          </div>
        </div>
        <ChatInput
          onSendMessage={onSendMessage}
          onStopGeneration={onStopGeneration}
          isGenerating={isGenerating}
          placeholder="Ask anything..."
          disabled={true}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 h-full">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h2 className="font-semibold text-foreground">Chat Session</h2>
          <p className="text-sm text-muted-foreground">
            {messages.length} messages
          </p>
        </div>
        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => downloadChatAsPDF(messages, `chat-${chatId}.pdf`)}
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </Button>
          )}
          {onClearChat && messages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearChat}
              className="gap-2"
              data-testid="button-clear-chat"
            >
              <RotateCcw className="w-4 h-4" />
              Clear Chat
            </Button>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea
          ref={scrollAreaRef}
          className="h-full"
          onScrollCapture={handleScroll}
        >
          <div className="min-h-full p-6 space-y-4">
            {messages.map((msg, i) => (
              <ChatMessage key={i} message={msg} userName={userName} />
            ))}

            {!autoScroll && messages.length > 3 && (
              <div className="sticky flex justify-center bottom-4">
                <Button
                  variant="secondary"
                  size="sm"
                  className="shadow-lg"
                  onClick={() => {
                    setAutoScroll(true);
                    if (scrollAreaRef.current) {
                      const scrollContainer =
                        scrollAreaRef.current.querySelector(
                          "[data-radix-scroll-area-viewport]"
                        );
                      if (scrollContainer) {
                        scrollContainer.scrollTop =
                          scrollContainer.scrollHeight;
                      }
                    }
                  }}
                  data-testid="button-scroll-to-bottom"
                >
                  Scroll to bottom
                </Button>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Input Area */}
      <ChatInput
        onSendMessage={onSendMessage}
        onStopGeneration={onStopGeneration}
        isGenerating={isGenerating}
        placeholder="Ask anything"
        disabled={!chatId}
      />
    </div>
  );
}

