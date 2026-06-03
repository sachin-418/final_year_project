import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, FileText, MessageCircle, Clock, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import type { DoctorReply, Report } from "@/store/appStore";

export default function NotificationsPage() {
  const { notifications, markNotificationRead } = useAppContext();
  const [selectedNotificationId, setSelectedNotificationId] = useState<string | null>(null);

  const selectedNotification = notifications.find((notification) => notification.id === selectedNotificationId) ?? null;

  const getNotificationDetails = (data: Report | DoctorReply | { report: Report; reply: DoctorReply }) => {
    if ("report" in data && "reply" in data) {
      return {
        report: data.report,
        reply: data.reply,
      };
    }

    if ("solution" in data) {
      return { report: null, reply: data };
    }

    return { report: data, reply: data.doctorReply ?? null };
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
          <Bell className="h-6 w-6 text-primary" /> Notifications
        </h2>

        {notifications.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No notifications yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {notifications.map((n) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => {
                    markNotificationRead(n.id);
                    setSelectedNotificationId(n.id);
                  }}
                  className={`glass-card p-4 cursor-pointer transition-all ${!n.read ? "ring-2 ring-primary/30 bg-primary/5" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      n.type === "report" ? "gradient-primary" : "gradient-success"
                    }`}>
                      {n.type === "report" ? <FileText className="h-5 w-5 text-primary-foreground" /> : <MessageCircle className="h-5 w-5 text-primary-foreground" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-foreground text-sm">{n.title}</h4>
                        {!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                      <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {n.timestamp.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        <AnimatePresence>
          {selectedNotification && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm p-4"
              onClick={() => setSelectedNotificationId(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="glass-card w-full max-w-xl p-6 max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-foreground">Notification Details</h3>
                  <button onClick={() => setSelectedNotificationId(null)} className="p-1 rounded hover:bg-muted">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-3">
                  <p className="text-sm"><span className="text-muted-foreground">Title:</span> <span className="font-medium text-foreground">{selectedNotification.title}</span></p>
                  <p className="text-sm"><span className="text-muted-foreground">Message:</span> <span className="font-medium text-foreground">{selectedNotification.message}</span></p>

                  {selectedNotification.type === "reply" && selectedNotification.data && (
                    (() => {
                      const details = getNotificationDetails(selectedNotification.data);
                      return (
                        <div className="space-y-3 pt-2">
                          {details.report && (
                            <div className="p-3 rounded-lg bg-muted/30">
                              <p className="text-sm font-semibold text-foreground mb-2">Patient Report</p>
                              <p className="text-sm text-foreground"><span className="text-muted-foreground">Condition:</span> {details.report.checkupResult.diseaseName}</p>
                              <p className="text-sm text-foreground"><span className="text-muted-foreground">Patient input:</span> {details.report.patientInput || "N/A"}</p>
                              <p className="text-sm text-foreground"><span className="text-muted-foreground">Follow-up question:</span> {details.report.followUpQuestion || "N/A"}</p>
                            </div>
                          )}

                          {details.reply && (
                            <div className="p-3 rounded-lg bg-secondary/5 border border-secondary/20">
                              <p className="text-sm font-semibold text-secondary mb-1">Doctor Reply</p>
                              <p className="text-sm text-foreground">{details.reply.solution}</p>
                              {details.reply.timeSlot && (
                                <p className="text-xs text-muted-foreground mt-2">
                                  📅 {details.reply.timeSlot.type} - {details.reply.timeSlot.dateTime}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })()
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
