const products = [
  // Mobile Phones
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300",
    name: "iPhone 15 Pro Max",
    price: 1199,
    specification: "6.7-inch Super Retina XDR display, A17 Pro chip, 256GB storage, Triple camera system with 48MP main"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300",
    name: "Samsung Galaxy S24 Ultra",
    price: 1299,
    specification: "6.8-inch Dynamic AMOLED 2X, Snapdragon 8 Gen 3, 12GB RAM, 256GB storage, 200MP camera"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300",
    name: "Google Pixel 8 Pro",
    price: 999,
    specification: "6.7-inch LTPO OLED, Google Tensor G3, 12GB RAM, 128GB storage, Triple rear camera setup"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1592899677977-9c10c23e4b34?w=300",
    name: "OnePlus 12",
    price: 799,
    specification: "6.82-inch LTPO4 AMOLED, Snapdragon 8 Gen 3, 16GB RAM, 512GB storage, 50MP triple camera"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=300",
    name: "Xiaomi 14 Ultra",
    price: 1099,
    specification: "6.73-inch LTPO AMOLED, Snapdragon 8 Gen 3, 16GB RAM, 512GB storage, Leica quad camera"
  },
  
  // Laptops
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300",
    name: "MacBook Pro 16-inch M3",
    price: 2499,
    specification: "16-inch Liquid Retina XDR display, Apple M3 Max chip, 36GB unified memory, 1TB SSD storage"
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300",
    name: "Dell XPS 13 Plus",
    price: 1299,
    specification: "13.4-inch InfinityEdge touch display, Intel Core i7-1360P, 16GB RAM, 512GB SSD"
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300",
    name: "HP Spectre x360",
    price: 1199,
    specification: "13.5-inch OLED touch display, Intel Core i7-1355U, 16GB RAM, 1TB SSD, 360° convertible"
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300",
    name: "ASUS ROG Strix G15",
    price: 1499,
    specification: "15.6-inch FHD 144Hz display, AMD Ryzen 9 7940HX, RTX 4060, 16GB RAM, 1TB SSD"
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1587614295999-6c1c13675117?w=300",
    name: "Lenovo ThinkPad X1 Carbon",
    price: 1399,
    specification: "14-inch WUXGA IPS display, Intel Core i7-1365U, 16GB RAM, 512GB SSD, Carbon fiber build"
  },
  
  // Tablets
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300",
    name: "iPad Pro 12.9-inch M2",
    price: 1099,
    specification: "12.9-inch Liquid Retina XDR display, Apple M2 chip, 128GB storage, 12MP cameras"
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=300",
    name: "Samsung Galaxy Tab S9 Ultra",
    price: 1199,
    specification: "14.6-inch Super AMOLED display, Snapdragon 8 Gen 2, 12GB RAM, 256GB storage, S Pen included"
  },
  {
    id: 13,
    image: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=300",
    name: "Microsoft Surface Pro 9",
    price: 999,
    specification: "13-inch PixelSense touchscreen, Intel Core i7-1255U, 16GB RAM, 256GB SSD, Detachable keyboard"
  },
  {
    id: 14,
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=300",
    name: "Amazon Fire HD 10",
    price: 149,
    specification: "10.1-inch Full HD display, Octa-core processor, 3GB RAM, 32GB storage, Alexa built-in"
  },
  {
    id: 15,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300",
    name: "Lenovo Tab P11 Pro",
    price: 399,
    specification: "11.5-inch OLED display, MediaTek Kompanio 1300T, 6GB RAM, 128GB storage, Quad speakers"
  },
  
  // Smart Watches
  {
    id: 16,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
    name: "Apple Watch Series 9",
    price: 399,
    specification: "45mm case, S9 SiP chip, Always-On Retina display, Blood oxygen sensor, ECG capability"
  },
  {
    id: 17,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300",
    name: "Samsung Galaxy Watch 6",
    price: 329,
    specification: "44mm Super AMOLED display, Exynos W930 processor, 16GB storage, Sleep tracking, GPS"
  },
  {
    id: 18,
    image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=300",
    name: "Garmin Forerunner 965",
    price: 599,
    specification: "1.4-inch AMOLED display, Multi-band GPS, 23-day battery life, Training metrics, Maps"
  },
  {
    id: 19,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300",
    name: "Fitbit Versa 4",
    price: 199,
    specification: "Always-on display, 6+ day battery, Built-in GPS, 40+ exercise modes, Stress management"
  },
  {
    id: 20,
    image: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=300",
    name: "Huawei Watch GT 4",
    price: 249,
    specification: "1.43-inch AMOLED display, 14-day battery life, 100+ workout modes, Health monitoring"
  },
  
  // Headphones & Earbuds
  {
    id: 21,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
    name: "Sony WH-1000XM5",
    price: 399,
    specification: "Wireless noise canceling, 30-hour battery, Multipoint connection, Hi-Res Audio, Touch controls"
  },
  {
    id: 22,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300",
    name: "Apple AirPods Pro 2nd Gen",
    price: 249,
    specification: "Active Noise Cancellation, H2 chip, Personalized Spatial Audio, 6 hours listening time"
  },
  {
    id: 23,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300",
    name: "Bose QuietComfort 45",
    price: 329,
    specification: "World-class noise cancellation, 24-hour battery, TriPort acoustic architecture, Bluetooth 5.1"
  },
  {
    id: 24,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=300",
    name: "Samsung Galaxy Buds2 Pro",
    price: 229,
    specification: "Active Noise Cancellation, 360 Audio, 8-hour battery, IPX7 water resistance"
  },
  {
    id: 25,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300",
    name: "Sennheiser Momentum 4",
    price: 349,
    specification: "Adaptive Noise Cancellation, 60-hour battery, Audiophile sound, Smart Control app"
  },
  
  // Gaming Consoles
  {
    id: 26,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=300",
    name: "PlayStation 5",
    price: 499,
    specification: "Custom AMD Zen 2 CPU, RDNA 2 GPU, 16GB GDDR6 RAM, 825GB SSD, Ray tracing support"
  },
  {
    id: 27,
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300",
    name: "Xbox Series X",
    price: 499,
    specification: "Custom AMD Zen 2 CPU, RDNA 2 GPU, 16GB GDDR6 RAM, 1TB NVMe SSD, 4K gaming"
  },
  {
    id: 28,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300",
    name: "Nintendo Switch OLED",
    price: 349,
    specification: "7-inch OLED screen, Enhanced audio, 64GB internal storage, Portable and docked gaming"
  },
  {
    id: 29,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=300",
    name: "Steam Deck",
    price: 399,
    specification: "AMD APU, 7-inch touchscreen, 64GB eMMC storage, Runs Steam games, Portable PC gaming"
  },
  {
    id: 30,
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300",
    name: "ASUS ROG Ally",
    price: 699,
    specification: "AMD Ryzen Z1 Extreme, 7-inch FHD touchscreen, 512GB SSD, Windows 11, Handheld gaming"
  },
  
  // TVs
  {
    id: 31,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300",
    name: "Samsung QN90C Neo QLED 65\"",
    price: 1799,
    specification: "65-inch 4K Neo QLED, Quantum HDR 32X, Neural Quantum Processor 4K, Object Tracking Sound+"
  },
  {
    id: 32,
    image: "https://images.unsplash.com/photo-1571695206643-b2e8464bae06?w=300",
    name: "LG C3 OLED 55\"",
    price: 1399,
    specification: "55-inch 4K OLED, α9 Gen6 AI Processor, Dolby Vision IQ, HDMI 2.1, webOS 23"
  },
  {
    id: 33,
    image: "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=300",
    name: "Sony X90L 75\"",
    price: 1999,
    specification: "75-inch 4K LED, Cognitive Processor XR, XR Triluminos Pro, Perfect for PlayStation 5"
  },
  {
    id: 34,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300",
    name: "TCL 6-Series 65\"",
    price: 949,
    specification: "65-inch 4K QLED, Mini-LED backlight, Dolby Vision HDR, Google TV, 144Hz VRR"
  },
  {
    id: 35,
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=300",
    name: "Hisense U8H 65\"",
    price: 799,
    specification: "65-inch 4K ULED, Quantum Color, Full Array Local Dimming, Google TV, Gaming mode"
  },
  
  // Speakers
  {
    id: 36,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300",
    name: "Sonos Arc",
    price: 899,
    specification: "Dolby Atmos soundbar, 11 high-performance drivers, Trueplay tuning, Voice control"
  },
  {
    id: 37,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=300",
    name: "JBL Charge 5",
    price: 179,
    specification: "Portable Bluetooth speaker, IP67 waterproof, 20-hour playtime, PartyBoost feature"
  },
  {
    id: 38,
    image: "https://images.unsplash.com/photo-1563330232-57114bb0823c?w=300",
    name: "Bose SoundLink Revolve+",
    price: 329,
    specification: "360-degree Bluetooth speaker, 17-hour battery, Water-resistant, True stereo mode"
  },
  {
    id: 39,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
    name: "Amazon Echo Studio",
    price: 199,
    specification: "High-fidelity smart speaker, 5 directional speakers, Dolby Atmos, Alexa built-in"
  },
  {
    id: 40,
    image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=300",
    name: "Marshall Acton III",
    price: 279,
    specification: "Bluetooth speaker, Marshall signature sound, Multi-directional sound, Classic design"
  },
  
  // Cameras
  {
    id: 41,
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=300",
    name: "Canon EOS R6 Mark II",
    price: 2499,
    specification: "24.2MP full-frame sensor, DIGIC X processor, 4K 60p video, In-body image stabilization"
  },
  {
    id: 42,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300",
    name: "Sony Alpha A7 IV",
    price: 2499,
    specification: "33MP full-frame sensor, Real-time Eye AF, 4K 60p recording, 5-axis stabilization"
  },
  {
    id: 43,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300",
    name: "Nikon Z9",
    price: 5499,
    specification: "45.7MP stacked sensor, 8K 30p video, 120fps continuous shooting, No mechanical shutter"
  },
  {
    id: 44,
    image: "https://images.unsplash.com/photo-1613149620293-c3b4c96fbbab?w=300",
    name: "Fujifilm X-T5",
    price: 1699,
    specification: "40.2MP X-Trans sensor, Film simulation modes, 6.2K 30p video, Weather-sealed body"
  },
  {
    id: 45,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300",
    name: "GoPro Hero 12 Black",
    price: 399,
    specification: "5.3K60 video, HyperSmooth 6.0 stabilization, HDR photo/video, Waterproof to 33ft"
  },
  
  // Smart Home Devices
  {
    id: 46,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300",
    name: "Amazon Echo Dot 5th Gen",
    price: 49,
    specification: "Compact smart speaker, Alexa voice control, Improved audio, Smart home hub"
  },
  {
    id: 47,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
    name: "Google Nest Hub Max",
    price: 229,
    specification: "10-inch HD display, Google Assistant, Face Match, Nest Cam built-in, Smart home control"
  },
  {
    id: 48,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300",
    name: "Ring Video Doorbell Pro 2",
    price: 249,
    specification: "1536p HD video, 3D Motion Detection, Pre-Roll technology, Works with Alexa"
  },
  {
    id: 49,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300",
    name: "Philips Hue Color Starter Kit",
    price: 199,
    specification: "3 color bulbs + bridge, 16 million colors, Voice control, Schedule lighting"
  },
  {
    id: 50,
    image: "https://images.unsplash.com/photo-1529917078029-b14df47050be?w=300",
    name: "Nest Learning Thermostat",
    price: 249,
    specification: "Auto-learning algorithm, Energy saving, Remote control, Works with Google Assistant"
  },
  
  // Exercise Equipment
  {
    id: 51,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300",
    name: "Peloton Bike+",
    price: 2495,
    specification: "22-inch HD touchscreen, Auto-follow resistance, Apple GymKit integration, Live classes"
  },
  {
    id: 52,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300",
    name: "NordicTrack Commercial 1750",
    price: 1999,
    specification: "14-inch HD touchscreen, iFit membership included, -3% to 15% incline, 0-12 MPH"
  },
  {
    id: 53,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300",
    name: "Bowflex SelectTech 552",
    price: 399,
    specification: "Adjustable dumbbells, 5-52.5 lbs per dumbbell, Space-saving design, Quick weight changes"
  },
  {
    id: 54,
    image: "https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?w=300",
    name: "Mirror Home Gym",
    price: 1495,
    specification: "Interactive fitness mirror, Live and on-demand classes, Personal training, Compact design"
  },
  {
    id: 55,
    image: "https://images.unsplash.com/photo-1517963628607-235ccdd5476c?w=300",
    name: "Concept2 Model D Rower",
    price: 945,
    specification: "Performance monitor PM5, Flywheel design, Adjustable footrests, Quick assembly"
  },
  
  // Computer Accessories
  {
    id: 56,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300",
    name: "Logitech MX Master 3S",
    price: 99,
    specification: "Wireless mouse, 8K DPI sensor, USB-C charging, Multi-device connectivity, Quiet clicks"
  },
  {
    id: 57,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300",
    name: "Keychron K2 V2",
    price: 79,
    specification: "Wireless mechanical keyboard, Gateron switches, RGB backlight, Mac/PC compatible"
  },
  {
    id: 58,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300",
    name: "Dell UltraSharp U2723QE",
    price: 529,
    specification: "27-inch 4K monitor, IPS Black technology, USB-C hub, Height adjustable stand"
  },
  {
    id: 59,
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=300",
    name: "Blue Yeti Nano",
    price: 99,
    specification: "USB condenser microphone, Cardioid pickup pattern, Real-time LED meter, Plug and play"
  },
  {
    id: 60,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=300",
    name: "Logitech C920s Pro HD",
    price: 69,
    specification: "Webcam with privacy shutter, 1080p 30fps, Auto-focus, Dual stereo mics"
  },
  
  // Power Banks & Chargers
  {
    id: 61,
    image: "https://images.unsplash.com/photo-1609592919307-1b29ff7df6a6?w=300",
    name: "Anker PowerCore 10000",
    price: 29,
    specification: "10000mAh capacity, PowerIQ technology, MultiProtect safety, Compact design"
  },
  {
    id: 62,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300",
    name: "Belkin BoostCharge Pro",
    price: 149,
    specification: "3-in-1 wireless charger, 15W fast charging, MagSafe compatible, Qi-certified"
  },
  {
    id: 63,
    image: "https://images.unsplash.com/photo-1609592919307-1b29ff7df6a6?w=300",
    name: "RAVPower 20000mAh",
    price: 39,
    specification: "20000mAh capacity, USB-C PD 60W, Quick Charge 3.0, LED display"
  },
  {
    id: 64,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300",
    name: "Apple MagSafe Charger",
    price: 39,
    specification: "Wireless charger, MagSafe technology, 15W fast charging, iPhone 12+ compatible"
  },
  {
    id: 65,
    image: "https://images.unsplash.com/photo-1609592919307-1b29ff7df6a6?w=300",
    name: "Samsung 45W Super Fast Charger",
    price: 49,
    specification: "45W USB-C charger, Super Fast Charging 2.0, PPS technology, Compact design"
  },
  
  // Drones
  {
    id: 66,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=300",
    name: "DJI Mini 4 Pro",
    price: 759,
    specification: "4K/60fps video, 34-min flight time, Omnidirectional obstacle sensing, Under 249g"
  },
  {
    id: 67,
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=300",
    name: "DJI Air 3",
    price: 1049,
    specification: "Dual cameras, 4K/60fps HDR, 46-min flight time, 15km transmission range"
  },
  {
    id: 68,
    image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=300",
    name: "Autel EVO Lite+",
    price: 849,
    specification: "6K camera, 40-min flight time, 3-axis gimbal, Obstacle avoidance, Moonlight algorithm"
  },
  {
    id: 69,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300",
    name: "Skydio 2+",
    price: 999,
    specification: "4K60 HDR camera, AI-powered tracking, Obstacle avoidance, 27-min flight time"
  },
  {
    id: 70,
    image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=300",
    name: "Parrot Anafi",
    price: 699,
    specification: "4K HDR camera, 180° tilt gimbal, 25-min flight time, Zoom capabilities, Compact design"
  },
  
  // VR Headsets
  {
    id: 71,
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=300",
    name: "Meta Quest 3",
    price: 499,
    specification: "Mixed reality headset, Snapdragon XR2 Gen 2, 128GB storage, Hand tracking, 4K+ display"
  },
  {
    id: 72,
    image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=300",
    name: "PlayStation VR2",
    price: 549,
    specification: "4K HDR display, 110° field of view, Eye tracking, Haptic feedback, PS5 exclusive"
  },
  {
    id: 73,
    image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=300",
    name: "HTC Vive Pro 2",
    price: 799,
    specification: "5K resolution, 120° field of view, SteamVR tracking, Hi-Res certified audio"
  },
  {
    id: 74,
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=300",
    name: "Apple Vision Pro",
    price: 3499,
    specification: "Spatial computing, M2 + R1 chips, 4K micro-OLED displays, Eye + hand tracking"
  },
  {
    id: 75,
    image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=300",
    name: "Valve Index",
    price: 999,
    specification: "130° field of view, 144Hz display, Finger tracking controllers, Off-ear audio"
  },
  
  // Audio Equipment
  {
    id: 76,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300",
    name: "Audio-Technica AT2020",
    price: 149,
    specification: "Condenser microphone, Cardioid polar pattern, 144 dB SPL, Side-address design"
  },
  {
    id: 77,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
    name: "Beyerdynamic DT 770 Pro",
    price: 179,
    specification: "Closed-back headphones, 80-ohm impedance, Velour ear pads, Professional monitoring"
  },
]

export default products