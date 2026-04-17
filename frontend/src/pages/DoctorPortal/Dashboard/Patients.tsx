import { useState } from "react";
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  FileText, 
  MessageSquare, 
  History,
  User,
  Activity
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const mockPatients = [
  { id: "P-101", name: "Moussa Traoré", gender: "Male", age: 45, lastVisit: "April 10, 2024", condition: "Hypertension", status: "Active" },
  { id: "P-102", name: "Awa Koné", gender: "Female", age: 29, lastVisit: "April 08, 2024", condition: "Dermatitis", status: "Follow-up" },
  { id: "P-103", name: "Jean-Pierre Kouassi", gender: "Male", age: 52, lastVisit: "April 05, 2024", condition: "Back Pain", status: "Active" },
  { id: "P-104", name: "Marie-Louise Bamba", gender: "Female", age: 38, lastVisit: "April 02, 2024", condition: "Type 2 Diabetes", status: "Inactive" },
  { id: "P-105", name: "Koffi N'Guessan", gender: "Male", age: 61, lastVisit: "March 28, 2024", condition: "Post-Op Recovery", status: "Active" },
];

const Patients = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPatients = mockPatients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center md:text-left">
          <h2 className="font-display text-2xl font-bold tracking-tight">My Patients</h2>
          <p className="text-sm text-muted-foreground flex items-center justify-center md:justify-start gap-2 font-medium">
            <Users size={14} className="text-primary" /> Managing {mockPatients.length} registered patients
          </p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              placeholder="Search patients or conditions..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-11 w-full pl-9 pr-4 bg-card border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all shadow-sm outline-none"
            />
          </div>
          <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl border-border shadow-sm hover:bg-muted transition-colors">
            <Filter size={18} />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredPatients.map((patient, i) => (
          <motion.div 
            key={patient.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group bg-card border border-border p-5 rounded-2xl shadow-card hover:border-primary/20 transition-all flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-5 w-full md:w-auto">
              <div className="w-14 h-14 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shrink-0 transition-transform group-hover:scale-105">
                <User size={28} />
              </div>
              <div className="text-left space-y-1">
                <div className="flex items-center gap-3">
                  <h4 className="font-bold text-foreground group-hover:text-primary transition-colors tracking-tight">{patient.name}</h4>
                  <Badge variant="outline" className={cn(
                    "text-[9px] px-2 py-0.5 h-auto rounded-lg font-bold uppercase tracking-wider",
                    patient.status === 'Active' ? "bg-success/5 text-success border-success/20" : 
                    patient.status === 'Follow-up' ? "bg-warning/5 text-warning border-warning/20" : "bg-muted/50 text-muted-foreground border-border"
                  )}>{patient.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground font-medium">
                  {patient.gender} • {patient.age} Years • Last visit: {patient.lastVisit}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 w-full md:w-auto">
               <div className="hidden lg:flex items-center gap-2 px-4 h-11 bg-muted/50 rounded-xl border border-transparent hover:border-border transition-all">
                  <Activity size={14} className="text-primary" />
                  <div className="text-left">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase leading-none tracking-widest">Condition</p>
                    <p className="text-xs font-bold text-foreground mt-0.5">{patient.condition}</p>
                  </div>
               </div>

               <div className="flex items-center gap-2 flex-1 md:flex-none">
                  <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors">
                    <History size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors">
                    <MessageSquare size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors">
                    <FileText size={18} />
                  </Button>
                  <div className="h-6 w-px bg-border mx-1" />
                  <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl transition-colors hover:bg-muted">
                    <MoreVertical size={18} />
                  </Button>
               </div>
            </div>
          </motion.div>
        ))}

        {filteredPatients.length === 0 && (
          <div className="py-20 text-center space-y-4 bg-muted/20 border border-dashed border-border rounded-2xl animate-in zoom-in-95 duration-500">
            <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto text-muted-foreground shadow-sm">
              <Search size={32} />
            </div>
            <div>
              <p className="font-bold text-lg">No patients found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search terms</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Patients;
