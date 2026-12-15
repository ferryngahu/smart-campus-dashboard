const DATA = {
  "project": {
    "name": "Sistem Terintegrasi Kampus Cerdas",
    "scope": "Absensi IoT, Portal Akademik & Manajemen Fasilitas",
    "week": 16,
    "totalWeeks": 24,
    "bac": 1200000000,
    "pv": 840000000,
    "ev": 756000000,
    "ac": 720000000
  },
  "kpis": [
    {
      "code": "KPI-01",
      "name": "Akurasi Pembacaan Sensor Absensi IoT (RFID/Face)",
      "target": 99,
      "actual": 99.4,
      "unit": "%",
      "status": "Green"
    },
    {
      "code": "KPI-02",
      "name": "Waktu Respons API Portal Akademik",
      "target": 200,
      "actual": 185,
      "unit": "ms",
      "status": "Green",
      "lowerIsBetter": true
    },
    {
      "code": "KPI-03",
      "name": "Integrasi Modul Manajemen Fasilitas Kampus",
      "target": 75,
      "actual": 62,
      "unit": "%",
      "status": "Yellow"
    },
    {
      "code": "KPI-04",
      "name": "Uptime Server & Gateway IoT Staging",
      "target": 99.5,
      "actual": 99.8,
      "unit": "%",
      "status": "Green"
    },
    {
      "code": "KPI-05",
      "name": "Penyelesaian Bug Kritis UAT (Defect Closure Rate)",
      "target": 95,
      "actual": 72,
      "unit": "%",
      "status": "Red"
    }
  ],
  "wbs": [
    {
      "id": "WBS-1.0",
      "name": "Inisiasi, Analisis Kebutuhan & Desain Arsitektur",
      "weight": 10,
      "progress": 100,
      "pv": 120000000,
      "ev": 120000000,
      "ac": 115000000,
      "status": "Completed"
    },
    {
      "id": "WBS-2.0",
      "name": "Pengadaan & Instalasi Perangkat Absensi IoT",
      "weight": 25,
      "progress": 96,
      "pv": 300000000,
      "ev": 288000000,
      "ac": 270000000,
      "status": "On-Track"
    },
    {
      "id": "WBS-3.0",
      "name": "Pengembangan Portal Akademik & Mobile App",
      "weight": 30,
      "progress": 70,
      "pv": 240000000,
      "ev": 252000000,
      "ac": 240000000,
      "status": "Ahead"
    },
    {
      "id": "WBS-4.0",
      "name": "Modul Manajemen Fasilitas & Smart Energy",
      "weight": 20,
      "progress": 40,
      "pv": 144000000,
      "ev": 96000000,
      "ac": 95000000,
      "status": "Delayed"
    },
    {
      "id": "WBS-5.0",
      "name": "Integrasi Sistem, UAT, Keamanan & Deployment",
      "weight": 15,
      "progress": 0,
      "pv": 36000000,
      "ev": 0,
      "ac": 0,
      "status": "Not Started"
    }
  ],
  "risks": [
    {
      "id": "RSK-01",
      "description": "Keterlambatan pengiriman & kalibrasi sensor IoT manajemen energi",
      "category": "Hardware / Supply",
      "prob": 4,
      "impact": 4,
      "level": "High",
      "mitigation": "Split pengiriman batch & gunakan vendor cadangan lokal",
      "status": "In Progress"
    },
    {
      "id": "RSK-02",
      "description": "Celah keamanan (SQLi/XSS) pada API integrasi Portal Akademik",
      "category": "Cybersecurity",
      "prob": 3,
      "impact": 5,
      "level": "High",
      "mitigation": "Penetration testing awal & implementasi WAF + OAuth2",
      "status": "Active Monitoring"
    },
    {
      "id": "RSK-03",
      "description": "Ketidakcocokan skema database SIAKAD lama dengan sistem baru",
      "category": "Technical / Data",
      "prob": 4,
      "impact": 4,
      "level": "High",
      "mitigation": "Bangun middleware ETL & lakukan migrasi bertahap",
      "status": "In Progress"
    },
    {
      "id": "RSK-04",
      "description": "Blank spot jaringan Wi-Fi kampus di gedung kuliah lama",
      "category": "Infrastructure",
      "prob": 3,
      "impact": 3,
      "level": "Medium",
      "mitigation": "Instalasi repeater & dukungan offline caching pada reader IoT",
      "status": "Mitigated"
    },
    {
      "id": "RSK-05",
      "description": "Resistensi dosen & staf terhadap sistem presensi biometrik/RFID",
      "category": "Change Mgmt",
      "prob": 3,
      "impact": 3,
      "level": "Medium",
      "mitigation": "Sosialisasi bertahap & pelatihan admin tiap fakultas",
      "status": "Scheduled"
    },
    {
      "id": "RSK-06",
      "description": "Lonjakan trafik akses portal saat pengisian KRS serentak",
      "category": "Performance",
      "prob": 2,
      "impact": 4,
      "level": "Medium",
      "mitigation": "Konfigurasi auto-scaling container & load testing 5.000 user",
      "status": "In Progress"
    },
    {
      "id": "RSK-07",
      "description": "Perubahan minor format laporan akademik dari bagian BAAK",
      "category": "Scope Creep",
      "prob": 2,
      "impact": 2,
      "level": "Low",
      "mitigation": "Terapkan prosedur Change Control Board (CCB) formal",
      "status": "Controlled"
    },
    {
      "id": "RSK-08",
      "description": "Keterlambatan jadwal pelatihan operator fasilitas gedung",
      "category": "Resource",
      "prob": 2,
      "impact": 2,
      "level": "Low",
      "mitigation": "Sediakan modul video tutorial mandiri & dokumentasi SOP",
      "status": "Controlled"
    }
  ],
  "milestones": [
    {
      "id": "MS-01",
      "name": "Kick-off & Arsitektur Sistem Smart Campus",
      "target": "Minggu 2",
      "actual": "Minggu 2",
      "variance": "0 Minggu",
      "status": "Completed"
    },
    {
      "id": "MS-02",
      "name": "Instalasi Perangkat IoT Absensi (15 Gedung)",
      "target": "Minggu 8",
      "actual": "Minggu 8",
      "variance": "0 Minggu",
      "status": "Completed"
    },
    {
      "id": "MS-03",
      "name": "Rilis Beta Portal Akademik Terintegrasi",
      "target": "Minggu 12",
      "actual": "Minggu 12",
      "variance": "0 Minggu",
      "status": "Completed"
    },
    {
      "id": "MS-04",
      "name": "Integrasi Modul Manajemen Fasilitas & Energi",
      "target": "Minggu 16",
      "actual": "Minggu 17",
      "variance": "+1 Minggu",
      "status": "Delayed"
    },
    {
      "id": "MS-05",
      "name": "User Acceptance Testing (UAT) & Security Audit",
      "target": "Minggu 20",
      "actual": "Minggu 21",
      "variance": "+1 Minggu",
      "status": "At Risk"
    },
    {
      "id": "MS-06",
      "name": "Go-Live & Serah Terima Operasional Kampus",
      "target": "Minggu 24",
      "actual": "Minggu 24",
      "variance": "0 Minggu",
      "status": "On-Track"
    }
  ],
  "trend": [
    {
      "period": "W2",
      "pv": 60,
      "ev": 60,
      "ac": 58
    },
    {
      "period": "W4",
      "pv": 150,
      "ev": 150,
      "ac": 145
    },
    {
      "period": "W6",
      "pv": 270,
      "ev": 265,
      "ac": 255
    },
    {
      "period": "W8",
      "pv": 420,
      "ev": 408,
      "ac": 390
    },
    {
      "period": "W10",
      "pv": 540,
      "ev": 520,
      "ac": 495
    },
    {
      "period": "W12",
      "pv": 660,
      "ev": 630,
      "ac": 600
    },
    {
      "period": "W14",
      "pv": 750,
      "ev": 700,
      "ac": 665
    },
    {
      "period": "W16",
      "pv": 840,
      "ev": 756,
      "ac": 720
    }
  ]
};
