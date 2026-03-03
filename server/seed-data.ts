export const JOB_CATEGORIES = [
  { name: "Delivery", slug: "delivery", icon: "Truck" },
  { name: "Driver", slug: "driver", icon: "Car" },
  { name: "Warehouse / Logistics", slug: "warehouse-logistics", icon: "Package" },
  { name: "Manufacturing", slug: "manufacturing", icon: "Factory" },
  { name: "Peon / Office Boy", slug: "peon-office-boy", icon: "Briefcase" },
  { name: "Housekeeping", slug: "housekeeping", icon: "Home" },
  { name: "Security Guard", slug: "security-guard", icon: "Shield" },
  { name: "Painter", slug: "painter", icon: "Paintbrush" },
  { name: "Labour / Helper", slug: "labour-helper", icon: "HardHat" },
  { name: "Technician", slug: "technician", icon: "Wrench" },
  { name: "Refrigerator & AC Technician", slug: "ac-technician", icon: "Snowflake" },
  { name: "Beautician", slug: "beautician", icon: "Scissors" },
  { name: "Cook / Chef", slug: "cook-chef", icon: "ChefHat" },
  { name: "Spa", slug: "spa", icon: "Flower2" },
  { name: "Waiter / Steward", slug: "waiter-steward", icon: "UtensilsCrossed" },
  { name: "Ward Boy", slug: "ward-boy", icon: "Heart" },
  { name: "Nurse / Compounder", slug: "nurse-compounder", icon: "Stethoscope" },
  { name: "Lab Technician / Pharmacist", slug: "lab-technician", icon: "FlaskConical" },
  { name: "Trainer", slug: "trainer", icon: "GraduationCap" },
  { name: "Event Management", slug: "event-management", icon: "PartyPopper" },
  { name: "Back Office / Data Entry", slug: "back-office-data-entry", icon: "Keyboard" },
  { name: "Telesales / Telemarketing", slug: "telesales-telemarketing", icon: "PhoneCall" },
  { name: "Customer Support / TeleCaller", slug: "customer-support", icon: "Headphones" },
  { name: "Sales / Business Development", slug: "sales-business-development", icon: "TrendingUp" },
  { name: "Digital Marketing", slug: "digital-marketing", icon: "Megaphone" },
  { name: "Marketing", slug: "marketing", icon: "BarChart" },
  { name: "Content Writer", slug: "content-writer", icon: "PenTool" },
  { name: "Field Sales", slug: "field-sales", icon: "MapPin" },
  { name: "Retail / Counter Sales", slug: "retail-counter-sales", icon: "Store" },
  { name: "Cashier", slug: "cashier", icon: "Banknote" },
  { name: "Recruiter / HR / Admin", slug: "recruiter-hr-admin", icon: "Users" },
  { name: "Receptionist", slug: "receptionist", icon: "DoorOpen" },
  { name: "Teacher / Tutor", slug: "teacher-tutor", icon: "BookOpen" },
  { name: "Video Editor", slug: "video-editor", icon: "Video" },
  { name: "Graphic / Web Designer", slug: "graphic-web-designer", icon: "Palette" },
  { name: "IT / Software / Data Analyst", slug: "it-software", icon: "Monitor" },
  { name: "Hardware / Network Engineer", slug: "hardware-network", icon: "Cpu" },
  { name: "Electrician", slug: "electrician", icon: "Zap" },
  { name: "Carpenter", slug: "carpenter", icon: "Hammer" },
  { name: "Plumber", slug: "plumber", icon: "Droplets" },
  { name: "Mechanic", slug: "mechanic", icon: "Settings" },
  { name: "Architect / Interior Designer", slug: "architect-interior", icon: "Compass" },
  { name: "Fashion Designer", slug: "fashion-designer", icon: "Shirt" },
  { name: "Legal", slug: "legal", icon: "Scale" },
  { name: "Accountant", slug: "accountant", icon: "Calculator" },
];

export const CITIES_WITH_LOCALITIES: Record<string, { state: string; localities: string[] }> = {
  "Delhi": {
    state: "Delhi",
    localities: [
      "Connaught Place","Karol Bagh","Rajouri Garden","Janakpuri",
      "Dwarka Sector 10","Dwarka Sector 12","Dwarka Sector 13","Dwarka Sector 14",
      "Rohini Sector 3","Rohini Sector 8","Rohini Sector 11","Pitampura",
      "Netaji Subhash Place","Wazirpur Industrial Area","Lawrence Road Industrial Area",
      "Okhla Phase 1","Okhla Phase 2","Okhla Phase 3","Patparganj Industrial Area",
      "Saket","Malviya Nagar","Greater Kailash 1","Greater Kailash 2","Kalkaji",
      "Nehru Place","Lajpat Nagar","South Extension","Hauz Khas","Vasant Kunj",
      "Mehrauli","Sangam Vihar","Govindpuri","Tughlakabad","Badarpur","Jasola",
      "East of Kailash","Mayur Vihar Phase 1","Mayur Vihar Phase 2","Preet Vihar",
      "Shahdara","Vikaspuri","Uttam Nagar","Tilak Nagar","Model Town",
      "Shastri Nagar","Shalimar Bagh","Bawana Industrial Area","Mundka",
      "Kirari","Narela","Burari","Civil Lines","Kamla Nagar","Patel Nagar"
    ]
  },
  "Noida": {
    state: "Uttar Pradesh",
    localities: [
      "Sector 1","Sector 2","Sector 3","Sector 10","Sector 15","Sector 16",
      "Sector 18","Sector 22","Sector 25","Sector 27","Sector 29","Sector 30",
      "Sector 31","Sector 32","Sector 34","Sector 37","Sector 44","Sector 45",
      "Sector 50","Sector 51","Sector 52","Sector 57","Sector 58","Sector 59",
      "Sector 62","Sector 63","Sector 65","Sector 71","Sector 72","Sector 73",
      "Sector 74","Sector 75","Sector 76","Sector 78","Sector 100","Sector 104",
      "Sector 107","Sector 110","Sector 120","Sector 121","Sector 125",
      "Sector 126","Sector 128","Sector 132","Sector 135","Sector 137",
      "Sector 142","Sector 143","Sector 144","Sector 145","Sector 150",
      "Sector 151","Sector 152","Sector 153","Sector 155","Sector 156",
      "Sector 157","Sector 158","Sector 160","Sector 168","Sector 170",
      "Botanical Garden","Noida City Centre","Electronic City","Film City","Atta Market"
    ]
  },
  "Greater Noida": {
    state: "Uttar Pradesh",
    localities: [
      "Alpha 1","Alpha 2","Beta 1","Beta 2","Gamma 1","Gamma 2",
      "Delta 1","Delta 2","Delta 3","Omega 1","Omega 2","Zeta 1","Zeta 2",
      "Eta 1","Eta 2","Mu","Nu","Phi","Chi","Pi",
      "Knowledge Park 1","Knowledge Park 2","Knowledge Park 3","Knowledge Park 5",
      "Pari Chowk","Noida Extension Sector 1","Noida Extension Sector 2",
      "Noida Extension Sector 3","Noida Extension Sector 4","Gaur City 1",
      "Gaur City 2","Techzone 4","Techzone 1","Sector 1 GN West",
      "Sector 2 GN West","Sector 12","Sector 16 B","Surajpur Industrial Area","Kasna"
    ]
  },
  "Gurgaon": {
    state: "Haryana",
    localities: [
      "Sector 14","Sector 15 Part 1","Sector 17","Sector 18","Sector 21",
      "Sector 22","Sector 23","Sector 27","Sector 29","Sector 31","Sector 32",
      "Sector 37","Sector 38","Sector 40","Sector 43","Sector 44","Sector 45",
      "Sector 46","Sector 47","Sector 48","Sector 49","Sector 50","Sector 51",
      "Sector 52","Sector 53","Sector 54","Sector 55","Sector 56","Sector 57",
      "Sector 65","Sector 66","Sector 67","Sector 68","Sector 69","Sector 70",
      "Sector 71","Sector 72","Sector 80","Sector 82","Sector 83","Sector 84",
      "Sector 85","Sector 86","Sector 88","Cyber City","DLF Phase 1","DLF Phase 2",
      "DLF Phase 3","DLF Phase 4","DLF Phase 5","Golf Course Road",
      "Golf Course Extension Road","MG Road","Sohna Road",
      "NH48 (Delhi-Gurgaon Expressway)","Udyog Vihar Phase 1","Udyog Vihar Phase 2",
      "Udyog Vihar Phase 3","Udyog Vihar Phase 4","Udyog Vihar Phase 5",
      "Manesar","IMT Manesar","Palam Vihar","South City 1","South City 2",
      "Nirvana Country","Malibu Town","Sushant Lok","Ardee City"
    ]
  },
  "Ghaziabad": {
    state: "Uttar Pradesh",
    localities: [
      "Vaishali Sector 1","Vaishali Sector 2","Vaishali Sector 3","Vaishali Sector 4",
      "Vaishali Sector 5","Vaishali Sector 6","Indirapuram Abhay Khand",
      "Indirapuram Shipra Sun City","Indirapuram Nyay Khand 1","Indirapuram Nyay Khand 2",
      "Indirapuram Ahinsa Khand","Vasundhara Sector 1","Vasundhara Sector 2",
      "Vasundhara Sector 3","Raj Nagar","Raj Nagar Extension","Kaushambi",
      "Crossing Republik","Sanjay Nagar","Lohia Nagar","Sahibabad Industrial Area",
      "GT Road","Shastri Nagar","Pratap Vihar","Govindpuram","Vijay Nagar",
      "Ankur Vihar","Dasna","Mohan Nagar","Tronica City","Arthala","Bhopura",
      "Nandgram","Rajendra Nagar","Duhai","Madhuban Bapudham"
    ]
  },
  "Faridabad": {
    state: "Haryana",
    localities: [
      "Sector 15","Sector 16","Sector 17","Sector 20","Sector 21","Sector 21C",
      "Sector 21D","Sector 22","Sector 23","Sector 24","Sector 25","Sector 26",
      "Sector 27","Sector 28","Sector 29","Sector 30","Sector 31","Sector 37",
      "Sector 44","Sector 45","Sector 46","NIT Area","Old Faridabad","Ballabhgarh",
      "Neharpar Faridabad","Sector 83","Sector 85","Sector 86","Sector 87",
      "Sector 88","Sector 89","Sector 90","Sector 91","IMT Faridabad",
      "NHPC Colony","Surajkund","Mewla Maharajpur","Tilpat"
    ]
  },
  "Mumbai": {
    state: "Maharashtra",
    localities: [
      "Andheri East","Andheri West","Bandra East","Bandra West","Borivali East",
      "Borivali West","Chembur","Dadar East","Dadar West","Goregaon East",
      "Goregaon West","Jogeshwari East","Jogeshwari West","Kandivali East",
      "Kandivali West","Kurla East","Kurla West","Lower Parel","Malad East",
      "Malad West","Mira Road","Mulund East","Mulund West","Powai",
      "Santacruz East","Santacruz West","Versova","Vikhroli East","Vikhroli West",
      "Wadala","Worli","Churchgate","Fort","Colaba","Nariman Point","Byculla",
      "Sewri","Govandi","Mankhurd","Kanjurmarg","Ghatkopar East","Ghatkopar West",
      "Chunabhatti","Sion","Matunga","Mahim","Mahalaxmi","Prabhadevi","Tardeo",
      "Grant Road","Navi Mumbai Vashi","Navi Mumbai Kharghar","Navi Mumbai Nerul",
      "Navi Mumbai Belapur","Panvel","Thane West","Thane East","Kalwa",
      "Dombivli East","Dombivli West","Kalyan East","Kalyan West","Badlapur",
      "Ulhasnagar","Bhiwandi","Mira Bhayandar","Virar","Vasai","Nalasopara","Dahisar"
    ]
  },
  "Bangalore": {
    state: "Karnataka",
    localities: [
      "Whitefield","Electronic City Phase 1","Electronic City Phase 2",
      "Koramangala 1st Block","Koramangala 4th Block","Koramangala 6th Block",
      "Koramangala 8th Block","HSR Layout Sector 1","HSR Layout Sector 2",
      "HSR Layout Sector 3","Indiranagar 1st Stage","Indiranagar 2nd Stage",
      "MG Road","Brigade Road","Marathahalli","Bellandur","Sarjapur Road",
      "BTM Layout","JP Nagar 1st Phase","JP Nagar 2nd Phase","JP Nagar 6th Phase",
      "Jayanagar 4th Block","Jayanagar 9th Block","Yelahanka New Town",
      "Yelahanka Old Town","Hebbal","Outer Ring Road","Bannerghatta Road",
      "KR Puram","Mahadevapura","Domlur","Richmond Town","Shivajinagar",
      "Malleswaram","Rajajinagar","Peenya Industrial Area","Yeshwantpur",
      "Basavanagudi","Banashankari 2nd Stage","Banashankari 3rd Stage",
      "Vijayanagar","Tumkur Road","Mysore Road","Kengeri","Bommanahalli",
      "Murugeshpalya","HAL 2nd Stage","Marathahalli Colony","Kadugodi",
      "Varthur","Brookefield","Hennur","Banaswadi","HBR Layout",
      "CV Raman Nagar","Rammurthy Nagar","Thanisandra","Jakkur","Devanahalli"
    ]
  },
  "Hyderabad": {
    state: "Telangana",
    localities: [
      "Madhapur","Gachibowli","HITEC City","Kondapur","Banjara Hills Road 1",
      "Banjara Hills Road 3","Banjara Hills Road 10","Banjara Hills Road 12",
      "Jubilee Hills","Ameerpet","Kukatpally Housing Board Colony","Kukatpally",
      "Begumpet","Secunderabad","LB Nagar","Dilsukhnagar","Uppal","Kompally",
      "Miyapur","Manikonda","Tolichowki","Mehdipatnam","Himayatnagar","Somajiguda",
      "Kavuri Hills","Raidurg","Nanakramguda","Kokapet","Financial District",
      "Tellapur","Patancheru","Shamshabad","Jeedimetla Industrial Estate",
      "Balanagar Industrial Area","Nacharam Industrial Area",
      "Sanathnagar Industrial Area","Moosapet","Hafeezpet","Nizampet",
      "Bachupally","Pragathi Nagar","Suchitra Junction","Bowenpally",
      "Malkajgiri","Neredmet","AS Rao Nagar","Yapral","Trimulgherry","Alwal"
    ]
  },
  "Chennai": {
    state: "Tamil Nadu",
    localities: [
      "Anna Nagar East","Anna Nagar West","T Nagar","Adyar","Velachery",
      "OMR Perungudi","OMR Sholinganallur","OMR Thoraipakkam","OMR Navalur",
      "Mount Road","Nungambakkam","Guindy Industrial Estate",
      "Ambattur Industrial Estate","Perambur","Royapettah","Mylapore","Kilpauk",
      "Kodambakkam","Vadapalani","Ashok Nagar","KK Nagar","Chromepet",
      "Pallavaram","Tambaram","Porur","Poonamallee","Sriperumbudur","Avadi",
      "Ambattur","Villivakkam","Kolathur","Perungudi","Taramani","Kotturpuram",
      "Besant Nagar","Thiruvanmiyur","Kottivakkam","Palavakkam","Egmore",
      "Purasawalkam","Park Town","George Town","Washermanpet","Tondiarpet",
      "Manali Industrial Area"
    ]
  },
  "Pune": {
    state: "Maharashtra",
    localities: [
      "Hinjewadi Phase 1","Hinjewadi Phase 2","Hinjewadi Phase 3","Baner",
      "Kharadi","Viman Nagar","Koregaon Park","Kalyani Nagar","Hadapsar",
      "Magarpatta City","Wakad","Pimpri","Chinchwad","Akurdi","Nigdi",
      "Kothrud","Deccan Gymkhana","Camp","Shivajinagar","Aundh","Bavdhan",
      "Pashan","Bopodi","Sus Road","Moshi","Chakan","Talegaon Dabhade",
      "Undri","Kondhwa","Ambegaon Budruk","Warje","Katraj","Bibwewadi",
      "Narhe","Swargate","Pimpri Chinchwad MIDC","Ranjangaon MIDC",
      "Bhosari MIDC","Talawade","Punawale","Ravet","Dhanori","Lohegaon",
      "Wagholi","Pisoli","Manjri","Phursungi","Wanowrie","Market Yard",
      "Nagar Road","Solapur Road","Satara Road","Sinhagad Road"
    ]
  },
  "Ahmedabad": {
    state: "Gujarat",
    localities: [
      "Satellite","Vastrapur","Prahlad Nagar","SG Highway","Navrangpura",
      "CG Road","Bodakdev","Thaltej","Bopal","South Bopal","Gota","Chandkheda",
      "Motera","Ranip","Maninagar","Isanpur","Nikol","Naroda","Vatva GIDC",
      "Narol","Odhav GIDC","Vastral","Ramol","Bapunagar","Amraiwadi","Rakhial",
      "Vejalpur","Juhapura","Paldi","Ellisbridge","Ambawadi","Drive-in Road",
      "Memnagar","Gurukul","Sola","Ghatlodia","New Ranip","Nava Vadaj",
      "Dudheshwar","Dariapur","Gomtipur","Khokhra","Behrampura","Meghaninagar",
      "Shahpur","Mirzapur","Kalupur","Saraspur","Asarwa","Kubernagar",
      "Bhaipura","Tragad","Nandej","Zundal","Manipur","Adalaj","Sanand"
    ]
  },
  "Kolkata": {
    state: "West Bengal",
    localities: [
      "Salt Lake Sector I","Salt Lake Sector II","Salt Lake Sector III",
      "Salt Lake Sector IV","Salt Lake Sector V","Rajarhat",
      "New Town Action Area 1","New Town Action Area 2","New Town Action Area 3",
      "Park Street","Esplanade","Howrah","Dum Dum","Behala","Jadavpur","Garia",
      "Barasat","Tollygunge","Ultadanga","Kasba","Phoolbagan","Shyambazar",
      "Bangur Avenue","BT Road","Lake Town","VIP Road","Baguiati","Madhyamgram",
      "Newmarket","Elgin Road","Ballygunge","Alipore","Bhowanipore","Gariahat",
      "Lake Gardens","Jodhpur Park","Dhakuria","Selimpur","Regent Park","Naktala",
      "Santoshpur","Mukundapur","Narendrapur","Sonarpur","Rajpur","Maheshtala",
      "Garden Reach","Taratala","Watgunge","Khidderpore","Metiabruz","Liluah",
      "Bally","Uttarpara","Serampore","Chandannagore","Hooghly Chinsurah",
      "Tribeni","Kalyani","Bangaon"
    ]
  },
  "Jaipur": {
    state: "Rajasthan",
    localities: [
      "Malviya Nagar","C Scheme","Vaishali Nagar","Mansarovar Sector 1",
      "Mansarovar Sector 2","Mansarovar Sector 3","Mansarovar Sector 4",
      "Mansarovar Sector 5","Mansarovar Sector 6","Raja Park","MI Road",
      "Tonk Road","Ajmer Road","Sirsi Road","Jagatpura","Shyam Nagar",
      "Vidhyadhar Nagar","Brahmpuri","Civil Lines","Bani Park","Sodala",
      "Sanganer","Sitapura Industrial Area","Pratap Nagar","New Sanganer Road",
      "Murlipura","Nirman Nagar","Lal Kothi","Tilak Nagar","Jhotwara",
      "Sindhi Camp","Gopalbari","Bais Godam","Khirni Phatak","Subhash Nagar",
      "Ramganj Mandi","Durgapura","Khatipura","Shastri Nagar","Gandhi Nagar",
      "Vidyadhar Nagar","Adarsh Nagar","Hasanpura","Mehandipur","Transport Nagar"
    ]
  },
  "Surat": {
    state: "Gujarat",
    localities: [
      "Adajan","Vesu","Athwa Lines","City Light","Piplod","Althan","Dumas Road",
      "Ghod Dod Road","Udhna","Udhna GIDC","Katargam","Ring Road","Varachha Road",
      "Kapodra","Limbayat","Pandesara GIDC","Bamroli","Uttran","Sachin GIDC",
      "Hazira Industrial Area","Olpad","Sarthana","Rander","Amroli","Bhestan",
      "Simada","Palanpur Patia","Jahangirpura","Gopipura","Nanpura","Rustampura",
      "Khatodara","Salabatpura","Majura Gate","Rampura","Puna Gam","Kadodara",
      "Bhatena","Kosad","Kim","Kamrej"
    ]
  },
  "Lucknow": {
    state: "Uttar Pradesh",
    localities: [
      "Hazratganj","Gomti Nagar Sector 1","Gomti Nagar Sector 2",
      "Gomti Nagar Extension","Indiranagar Sector 1","Indiranagar Sector 2",
      "Indiranagar Sector 3","Aliganj Sector J","Aliganj Sector K",
      "Aliganj Sector M","Mahanagar Sector 1","Mahanagar Sector 2","Vikas Nagar",
      "Alambagh","Chinhat","Faizabad Road","Kanpur Road","Vibhuti Khand",
      "Sushant Golf City","Eldeco Colony","Sultanpur Road","Sitapur Road",
      "Hardoi Road","Rajajipuram","Kalyanpur","Ashiyana","Jankipuram",
      "Kursi Road","Aashiyana","Bijnaur","Lucknow Cantonment","Aminabad",
      "Chowk","Naka Hindola"
    ]
  },
  "Chandigarh": {
    state: "Chandigarh",
    localities: [
      "Sector 8","Sector 9","Sector 10","Sector 11","Sector 14","Sector 15",
      "Sector 17","Sector 18","Sector 19","Sector 20","Sector 21","Sector 22",
      "Sector 27","Sector 28","Sector 29","Sector 32","Sector 34","Sector 35",
      "Sector 37","Sector 38","Sector 40","Sector 41","Sector 43","Sector 44",
      "Sector 46","Sector 47","Industrial Area Phase 1","Industrial Area Phase 2",
      "Manimajra","Mohali Phase 1","Mohali Phase 2","Mohali Phase 3B1",
      "Mohali Phase 3B2","Mohali Phase 4","Mohali Phase 5","Mohali Phase 7",
      "Mohali Phase 8","Mohali Phase 9","Mohali Phase 10","Mohali Phase 11",
      "Panchkula Sector 1","Panchkula Sector 5","Panchkula Sector 11",
      "Panchkula Sector 12","Panchkula Sector 14","Panchkula Sector 20",
      "Panchkula Sector 21","Zirakpur","Derabassi","Kharar","Landran","Baddi"
    ]
  },
  "Indore": {
    state: "Madhya Pradesh",
    localities: [
      "Vijay Nagar","AB Road","MG Road","Rajwada","Palasia","Geeta Bhawan",
      "Scheme 54","Scheme 78","Scheme 94","Scheme 97","Scheme 103","LIG Colony",
      "BDA Colony","Sudama Nagar","Bhawarkua","Nipania","Rau","Sanwer Road",
      "Dewas Road","Pithampur Industrial Area","Pologround","Manik Bagh",
      "Bijalpur","Lasudia","Rajendra Nagar","Bengali Square","Silicon City",
      "Annapurna Nagar","Tilak Nagar","Khajrana","Limbodi","Kanadiya",
      "Aerodrome Road","Saket Nagar","Sapna Sangeeta Road","Bicholi Hapsi"
    ]
  },
  "Patna": {
    state: "Bihar",
    localities: [
      "Boring Road","Bailey Road","Kankarbagh","Rajendra Nagar",
      "Patliputra Colony","Ashiana Nagar","Kurji","Danapur","Phulwari",
      "Saguna More","Gardanibagh","Frazer Road","Exhibition Road","Bankipur",
      "Kadamkuan","Jakkanpur","Ramkrishna Nagar","Anisabad","Mithapur",
      "Rupaspur","Kidwaipuri","AG Colony","Sheikhpura","Mahesh Nagar",
      "Hanuman Nagar","Budhma Colony"
    ]
  },
  "Nagpur": {
    state: "Maharashtra",
    localities: [
      "Dharampeth","Sitabuldi","Sadar","Bajaj Nagar","Trimurti Nagar",
      "Manish Nagar","Wardhaman Nagar","Hingna Road","Bhandara Road",
      "MIDC Hingna","Wadi","Kamptee Road","Amravati Road","Wardha Road",
      "Byramji Town","Civil Lines","Ramdaspeth","Khamla","Pratap Nagar",
      "Laxmi Nagar","Indora","Bhandewadi","Nari Road","Airport Road","Ajni",
      "Pardi","Itwari","Zingabai Takli","Pachpaoli","Nandanvan"
    ]
  },
  "Vadodara": {
    state: "Gujarat",
    localities: [
      "Alkapuri","Fatehgunj","Karelibaug","Manjalpur","Makarpura GIDC",
      "Waghodia Road","Gotri","Harni Road","Sama","Subhanpura","Vadsar Road",
      "Akota","Sayajigunj","Raopura","Wadi","Pratapnagar","Gorwa GIDC",
      "Nandesari GIDC","Atladra","Nizampura","Tarsali","Vasna Bhayli Road",
      "Bil","Bhayli","Maneja","Old Padra Road","Race Course Road","University Road"
    ]
  },
  "Nashik": {
    state: "Maharashtra",
    localities: [
      "College Road","Gangapur Road","Satpur MIDC","Ambad MIDC","Indira Nagar",
      "Panchavati","Peth Road","Cidco","Dwarka","Nashik Road","Deolali Camp",
      "Sinner Road","Mumbai-Agra Road","Mahatma Nagar","Pathardi Phata",
      "Aditi Nagar","Trimbak Road","Sharanpur Road","Canada Corner"
    ]
  },
  "Coimbatore": {
    state: "Tamil Nadu",
    localities: [
      "RS Puram","Gandhipuram","Peelamedu","Saibaba Colony","Singanallur",
      "Avinashi Road","Tidel Park Area","Kuniyamuthur","Hopes College Area",
      "Race Course","Ukkadam","Podanur","Sulur","Ganapathy","Kavundampalayam",
      "Kovaipudur","Saravanampatty","Kalapatti","Vadavalli","Thudiyalur",
      "Pollachi Road"
    ]
  },
  "Visakhapatnam": {
    state: "Andhra Pradesh",
    localities: [
      "Madhurawada","MVP Colony","Gajuwaka MIDC","Pendurthi","Steel Plant Area",
      "Rushikonda","Bheemunipatnam","Auto Nagar","Dwaraka Nagar",
      "Seethammadhara","Akkayyapalem","Siripuram","Dabagardens",
      "Gopalapatnam","Kommadi","Pedagantyada","Bheemunipatnam Beach Road",
      "Yarada","Bheemili"
    ]
  },
  "Rajkot": {
    state: "Gujarat",
    localities: [
      "Kalavad Road","150 Ft Ring Road","Gondal Road","Bhaktinagar",
      "Mochi Bazar","Tagore Road","University Road","Sadhuvasvani Road",
      "Kanak Road","Raiya Road","Mavdi","Pedak Road","Kotecha Chowk",
      "Yagnik Road","Lodhawad","Harikrupa Nagar","Bhavnagar Road",
      "Metoda GIDC","Shapar GIDC","Aji GIDC"
    ]
  },
  "Ludhiana": {
    state: "Punjab",
    localities: [
      "Ferozepur Road","Chandigarh Road","Jalandhar Road","BRS Nagar",
      "Model Town","Sarabha Nagar","Civil Lines","Gurdev Nagar","Anand Nagar",
      "Pakhowal Road","Focal Point Industrial Area","Ludhiana Cantt",
      "Dhandari Kalan","Dholewal","Miller Ganj","Ghumar Mandi"
    ]
  },
  "Jalandhar": {
    state: "Punjab",
    localities: [
      "Model Town","Lajpat Nagar","Guru Nanak Pura","Bus Stand Area",
      "Urban Estate Phase 1","Urban Estate Phase 2","New Jawahar Nagar",
      "GT Road","Phagwara Road","Adarsh Nagar","Basti Sheikh","Nakodar Road",
      "Kapurthala Road","Rama Mandi Industrial Area"
    ]
  },
  "Bhopal": {
    state: "Madhya Pradesh",
    localities: [
      "MP Nagar Zone 1","MP Nagar Zone 2","Arera Colony","Hoshangabad Road",
      "Katara Hills","Kohe Fiza","Govindpura Industrial Area",
      "Mandideep Industrial Area","Habibganj","Sahpura","Ashoka Garden",
      "Bagsevania","Kolar Road","Ayodhya Nagar","Shahpura","Trilanga",
      "Misrod","Bhadbhada Road","10 No. Stop","TT Nagar"
    ]
  },
  "Kochi": {
    state: "Kerala",
    localities: [
      "Kakkanad","Edapally","Kalamassery CSEZ","Aluva","Angamaly","Thrikkakara",
      "Vyttila","Palarivattom","MG Road Kochi","Ernakulam North","Ernakulam South",
      "Fort Kochi","Mattancherry","Vytilla Hub","Tripunithura","Maradu","Eloor"
    ]
  },
  "Bhubaneswar": {
    state: "Odisha",
    localities: [
      "Infocity","Chandrasekharpur","Unit 4","Unit 6","Nayapalli","Saheed Nagar",
      "Kharavela Nagar","Patia","Damana","Mancheswar Industrial Estate",
      "Rasulgarh","Baramunda","Vani Vihar","Kesura"
    ]
  },
  "Kanpur": {
    state: "Uttar Pradesh",
    localities: [
      "Swaroop Nagar","Govind Nagar","Kidwai Nagar","Shyam Nagar","Kakadeo",
      "Panki Industrial Area","GT Road","Fazalganj Industrial Area","Tilak Nagar",
      "Civil Lines","Barra","Armapur Estate"
    ]
  },
  "Agra": {
    state: "Uttar Pradesh",
    localities: [
      "Sanjay Place","Taj Nagari","Trans Yamuna Colony","Sikandra",
      "Fatehabad Road","Kamla Nagar","Dayal Bagh","Bodla Industrial Area"
    ]
  },
  "Raipur": {
    state: "Chhattisgarh",
    localities: [
      "Shankar Nagar","Telibandha","VIP Road Raipur","Devendra Nagar","Pandri",
      "Vidhan Sabha Road","Tikrapara","GE Road","Tatibandh","Birgaon MIDC"
    ]
  },
  "Ranchi": {
    state: "Jharkhand",
    localities: [
      "HB Road","Circular Road","Kantatoli","Doranda","Bariatu","Ratu Road",
      "Namkum Industrial Area","Hinoo","Dhurwa Industrial Area","Booty More"
    ]
  },
  "Mysore": {
    state: "Karnataka",
    localities: [
      "Hebbal Industrial Area","Vijayanagar","Kuvempunagar","Saraswathipuram",
      "Jayalakshmipuram","Lakshmipuram","Chamundipuram","Nazarbad","Bogadi",
      "Nanjangud Road"
    ]
  },
  "Goa": {
    state: "Goa",
    localities: [
      "Panaji","Mapusa","Margao","Vasco Da Gama","Ponda","Bicholim","Calangute",
      "Candolim","Porvorim","Madgaon","Verna Industrial Area",
      "Kundaim Industrial Area"
    ]
  },
  "Thiruvananthapuram": {
    state: "Kerala",
    localities: [
      "Technopark Campus","Kazhakkoottam","Kesavadasapuram","Pattom",
      "Vazhuthacaud","East Fort","Attipra","Poojappura","Ulloor","Sreekaryam",
      "Medical College Junction"
    ]
  },
  "Dehradun": {
    state: "Uttarakhand",
    localities: [
      "Rajpur Road","GMS Road","Haridwar Road","ISBT Area",
      "Selaqui Industrial Area","Balliwala","Dharampur","Nehru Colony",
      "Saharanpur Road","Jakhan","Sewla Kalan"
    ]
  },
  "Guwahati": {
    state: "Assam",
    localities: [
      "Guwahati Club Area","Six Mile","Zoo Narengi Road","Ganeshguri",
      "RG Baruah Road","VIP Road Guwahati","Chandmari","Beltola","Basistha",
      "Jalukbari"
    ]
  },
};

export const QUALIFICATIONS = [
  "Below 10th Pass",
  "10th Pass (SSC/Matriculation)",
  "12th Pass (HSC/Intermediate)",
  "ITI / Vocational Training",
  "Diploma (Polytechnic)",
  "B.A / B.Sc / B.Com (Graduation)",
  "B.Tech / B.E (Engineering)",
  "B.Pharma / B.Sc Nursing",
  "MBA / PGDM / MMS",
  "M.A / M.Sc / M.Com (Post Graduation)",
  "M.Tech / M.E",
  "LLB / LLM (Law)",
  "PhD / Doctorate",
  "Other",
];

export const INDUSTRIES = [
  "FMCG / Consumer Goods",
  "Retail / E-Commerce",
  "Logistics / Supply Chain / Courier",
  "IT / Software / Technology",
  "BPO / KPO / Call Centre",
  "Banking / Finance / Insurance (BFSI)",
  "Manufacturing / Production",
  "Real Estate / Construction",
  "Healthcare / Hospital / Pharma",
  "Education / Coaching / Training",
  "Food & Beverage / Restaurant / Hotel",
  "Security Services",
  "Facility Management / Housekeeping",
  "Automobile / Auto Ancillary",
  "Textile / Garments / Fashion",
  "Telecom",
  "Media / Advertising / PR",
  "Event Management",
  "Travel / Tourism / Hospitality",
  "Agriculture / Farming",
  "Chemical / Petrochemical",
  "Steel / Metal / Mining",
  "NGO / Social Work",
  "Government / Public Sector",
  "Other",
];

export const COMPANY_TYPES = [
  "Sole Proprietorship",
  "Partnership Firm",
  "Private Limited Company",
  "Public Limited Company",
  "Limited Liability Partnership (LLP)",
  "One Person Company (OPC)",
  "Section 8 Company (NGO)",
  "Government / PSU",
  "Start-Up (DPIIT Recognized)",
  "Other",
];

export const DOCUMENTS_LIST = [
  "Aadhaar Card",
  "PAN Card",
  "Driving License",
  "Voter ID",
  "Passport",
  "Bank Passbook",
  "10th Certificate",
  "12th Certificate",
  "Graduation Degree",
  "Experience Letter",
  "Relieving Letter",
  "Salary Slip",
  "Medical Certificate",
  "Police Clearance Certificate",
];

export const LANGUAGES_LIST = [
  "Hindi", "English", "Gujarati", "Marathi", "Tamil",
  "Telugu", "Bengali", "Kannada", "Punjabi", "Odia",
  "Malayalam", "Assamese", "Urdu", "Bhojpuri",
];

export const PERKS_LIST = [
  "Provident Fund (PF)",
  "ESI",
  "Health Insurance",
  "Yearly Bonus",
  "Lunch/Dinner",
  "Accommodation",
  "Transport",
  "Mobile",
  "Laptop",
  "Fuel Reimbursement",
  "Incentives",
  "Commission",
  "Gratuity",
  "Leave Benefits",
];
