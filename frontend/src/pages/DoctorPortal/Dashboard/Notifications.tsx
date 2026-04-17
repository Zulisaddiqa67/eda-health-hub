import { 
  Bell, 
  Calendar, 
  MessageSquare, 
  Info, 
  CheckCircle2, 
  Trash2, 
  Clock,
  MoreHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

const mockNotifications = [
  { id: 1, type: "appointment", title: "New Appointment Request", message: "Moussa Traoré has requested a video consultation for tomorrow at 10:00 AM.", time: "2 mins ago", read: false },
  { id: 2, type: "system", title: "System Update", message: "The teleconsultation module has been upgraded to provide better video quality.", time: "1 hour ago", read: false },
  { id: 3, type: "message", title: "New Message", message: "Dr. Koné sent you a message regarding the latest clinical protocols.", time: "3 hours ago", read: true },
  { id: 4, type: "appointment", title: "Appointment Cancelled", message: "Marie-Louise Bamba has cancelled their follow-up session scheduled for next Monday.", time: "5 hours ago", read: true },
  { id: 5, type: "appointment", title: "Follow-up Reminder", message: "Don't forget to review the lab results for Koffi N'Guessan before his 3 PM call.", time: "1 day ago", read: true },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');

  const filteredNotifications = activeTab === 'all' 
    ? notifications 
    : notifications.filter(n => !n.read);

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'appointment': return <Calendar size={18} className="text-primary" />;
      case 'message': return <MessageSquare size={18} className="text-blue-500" />;
      case 'system': return <Info size={18} className="text-amber-500" />;
      default: return <Bell size={18} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center md:text-left">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">Notifications</h2>
          <p className="text-sm text-muted-foreground font-medium">Stay updated with your latest alerts and activities</p>
        </div>
        
        <div className="flex items-center gap-2">
          {notifications.length > 0 && (
            <Button 
              variant="ghost" 
              onClick={clearAll}
              className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-destructive gap-2 h-10 px-4 rounded-xl transition-colors hover:bg-destructive/5"
            >
              <Trash2 size={14} /> Clear All
            </Button>
          )}
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <div className="flex items-center gap-1 p-2 bg-muted/30 border-b border-border">
          <button 
            onClick={() => setActiveTab('all')}
            className={cn(
              "flex-1 h-10 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
              activeTab === 'all' ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:bg-card/50"
            )}
          >
            All Alerts ({notifications.length})
          </button>
          <button 
            onClick={() => setActiveTab('unread')}
            className={cn(
              "flex-1 h-10 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
              activeTab === 'unread' ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:bg-card/50"
            )}
          >
            Unread ({notifications.filter(n => !n.read).length})
          </button>
        </div>

        <div className="divide-y divide-border min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredNotifications.map((notification) => (
              <motion.div 
                key={notification.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={cn(
                  "p-6 flex gap-5 group transition-colors",
                  notification.read ? "bg-transparent opacity-80" : "bg-primary/[0.02]"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border transition-transform group-hover:scale-105",
                  notification.read ? "bg-muted/50 text-muted-foreground border-border" : "bg-card text-primary border-primary/20 shadow-sm"
                )}>
                  {getIcon(notification.type)}
                </div>

                <div className="flex-1 space-y-1.5 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={cn("text-sm font-bold tracking-tight", notification.read ? "text-foreground/70" : "text-foreground")}>
                      {notification.title}
                    </h4>
                    <span className="text-[10px] font-bold text-muted-foreground/60 flex items-center gap-1 shrink-0 uppercase tracking-widest">
                      <Clock size={12} /> {notification.time}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                    {notification.message}
                  </p>
                  
                  <div className="flex items-center gap-3 pt-3">
                    {!notification.read && (
                      <Button 
                        size="sm" 
                        onClick={() => markAsRead(notification.id)}
                        className="h-8 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all"
                      >
                        <CheckCircle2 size={12} className="mr-1.5" /> Mark as read
                      </Button>
                    )}
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => deleteNotification(notification.id)}
                      className="h-8 rounded-lg text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-colors"
                    >
                      Delete
                    </Button>
                  </div>
                </div>

                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-muted transition-colors border border-transparent hover:border-border">
                    <MoreHorizontal size={16} />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredNotifications.length === 0 && (
            <div className="py-24 text-center space-y-4">
              <div className="w-16 h-16 bg-muted/50 rounded-2xl flex items-center justify-center mx-auto text-muted-foreground/50">
                <Bell size={32} />
              </div>
              <div>
                <p className="font-bold text-lg text-foreground/50 tracking-tight">No Notifications</p>
                <p className="text-xs text-muted-foreground/60 font-medium uppercase tracking-widest">You're all caught up!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
