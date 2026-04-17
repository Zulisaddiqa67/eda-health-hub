
export interface Appointment {
  id: string;
  patientName: string;
  patientPhoto?: string;
  time: string;
  date: string;
  type: 'Chat' | 'Audio' | 'Video';
  status: 'Upcoming' | 'In Progress' | 'Completed' | 'Cancelled';
  symptoms: string;
  notes?: string;
  history?: string[];
  attachments?: string[];
}

export interface DoctorStats {
  todayEarnings: number;
  totalPatients: number;
  averageRating: number;
  completedConsultations: number;
}

export const mockDocStats: DoctorStats = {
  todayEarnings: 45000,
  totalPatients: 124,
  averageRating: 4.8,
  completedConsultations: 852,
};

export const mockAppointments: Appointment[] = [
  {
    id: "APT-001",
    patientName: "Moussa Traoré",
    patientPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    time: "09:00 AM",
    date: "2024-04-10",
    type: 'Video',
    status: 'Upcoming',
    symptoms: "Persistent dry cough for 3 days, mild fever at night.",
    history: ["Last consultation: Jan 2024 (Common Cold)", "Allergic to Penicillin"],
    attachments: ["chest_xray.png"]
  },
  {
    id: "APT-002",
    patientName: "Awa Koné",
    patientPhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    time: "10:30 AM",
    date: "2024-04-10",
    type: 'Chat',
    status: 'In Progress',
    symptoms: "Severe skin rash on arms after using new detergent.",
    history: ["Known case of Eczema"],
    attachments: ["rash_photo.jpg"]
  },
  {
    id: "APT-003",
    patientName: "Jean-Pierre Kouassi",
    time: "11:45 AM",
    date: "2024-04-10",
    type: 'Audio',
    status: 'Upcoming',
    symptoms: "Recurring lower back pain after lifting heavy boxes.",
  },
  {
    id: "APT-004",
    patientName: "Marie-Louise Bamba",
    patientPhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    time: "02:15 PM",
    date: "2024-04-10",
    type: 'Video',
    status: 'Completed',
    symptoms: "Follow-up consultation for hypertension medication.",
    notes: "Patient reports blood pressure is stable. Continuing current dosage."
  }
];

export const specializations = [
  "General Physician",
  "Dermatologist",
  "Pediatrician",
  "Cardiologist",
  "Neurologist",
  "Gynecologist",
  "Psychiatrist",
  "Orthopedic Surgeon",
  "ENT Specialist"
];

export const degrees = [
  "MBBS",
  "MD",
  "FCPS",
  "PhD",
  "Master of Surgery (MS)",
  "Diploma in Medical Sciences"
];

export const cities = [
  "Abidjan",
  "Bouaké",
  "Daloa",
  "Korhogo",
  "Yamoussoukro",
  "San-Pédro",
  "Gagnoa"
];
