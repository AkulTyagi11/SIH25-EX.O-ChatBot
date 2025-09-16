import { useState } from "react";
import { useRef } from "react";
import { Button } from "../components/UI/Button";
import { ScrollArea } from "../components/UI/ScrollArea";
import { Avatar, AvatarFallback } from "../components/UI/Avatar";
import { Separator } from "../components/UI/Separator";
import { 
  MessageSquare, 
  Plus, 
  Settings, 
  LogOut, 
  Clock,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Trash
} from "lucide-react";

export default function ChatSidebar({ 
  user, 
  chatSessions, 
  onNewChat, 
  onSelectChat, 
  onDeleteChat,
  onLogout,
  isCollapsed = false,
  onToggleCollapse
}) {
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const dropdownRefs = useRef({});

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`;
    return date.toLocaleDateString();
  };

  if (isCollapsed) {
    return (
      <div className="flex flex-col w-16 border-r bg-sidebar border-sidebar-border">
        <div className="flex justify-center p-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onToggleCollapse}
            data-testid="button-expand-sidebar"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex flex-col items-center flex-1 px-2 space-y-4">
          <Button 
            variant="default" 
            size="icon"
            onClick={onNewChat}
            data-testid="button-new-chat-collapsed"
          >
            <Plus className="w-4 h-4" />
          </Button>
          
          <div className="flex-1" />
          
          <Avatar className="w-8 h-8">
            <AvatarFallback className="text-xs">
              {user.username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onLogout}
            data-testid="button-logout-collapsed"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full border-r w-80 bg-sidebar border-sidebar-border">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-sidebar-primary" />
            <span className="font-semibold text-sidebar-foreground">ARGO AI</span>
          </div>
          {onToggleCollapse && (
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onToggleCollapse}
              data-testid="button-collapse-sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
          )}
        </div>
        
        <Button 
          onClick={onNewChat} 
          className="w-full gap-2"
          data-testid="button-new-chat"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </Button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-hidden">
        <div className="p-4 pb-2">
          <div className="flex items-center mb-2 text-sm text-muted-foreground">
            <Clock className="w-3 h-3 mr-2" />
            Recent Chats
          </div>
        </div>
        
        <ScrollArea className="flex-1 px-4">
          <div className="space-y-1">
            {chatSessions.map((chat) => (
              <div
                key={chat.id}
                className={`
                  group cursor-pointer rounded-md p-3 transition-colors hover-elevate relative
                  ${chat.isActive ? 'bg-sidebar-accent' : ''}
                `}
                onMouseEnter={() => {}}
                onMouseLeave={() => { setDropdownOpen(null); }}
                data-testid={`chat-item-${chat.id}`}
              >
                <div className="flex items-start space-x-3" onClick={() => onSelectChat(chat.id)}>
                  <MessageSquare className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium truncate text-sidebar-foreground">
                      {chat.title}
                    </h4>
                    <p className="mt-1 text-xs truncate text-muted-foreground">
                      {chat.lastMessage}
                    </p>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {formatTime(chat.timestamp)}
                    </div>
                  </div>
                  {/* Dropdown trigger */}
                  <div className="relative">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="ml-1 opacity-70 hover:opacity-100"
                      onClick={e => {
                        e.stopPropagation();
                        setDropdownOpen(dropdownOpen === chat.id ? null : chat.id);
                      }}
                      ref={el => dropdownRefs.current[chat.id] = el}
                      aria-label="Chat options"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                    {/* Dropdown menu */}
                    {dropdownOpen === chat.id && (
                      <div className="absolute right-0 z-10 w-32 mt-2 bg-white border border-gray-200 rounded shadow-lg dark:bg-gray-800 dark:border-gray-700">
                        <button
                          className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                          onClick={e => {
                            e.stopPropagation();
                            setDropdownOpen(null);
                            onDeleteChat && onDeleteChat(chat.id);
                          }}
                        >
                          <Trash className="w-4 h-4 mr-2" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarFallback>
                {user.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate text-sidebar-foreground">
                {user.username}
              </p>
              <p className="text-xs text-green-400 text-muted-foreground">Online</p>
            </div>
          </div>
          
          <div className="flex space-x-1">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => console.log('Settings clicked')}
              data-testid="button-settings"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onLogout}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}