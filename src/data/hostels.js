export const INITIAL_HOSTELS = [
  {
    id: 'GH-01',
    code: 'GH-01',
    name: 'Ganga Hostel (GH-01)',
    type: 'Boys',
    category: 'Undergraduate',
    capacity: 480,
    occupied: 422,
    available: 58,
    reserved: 16,
    maintenance: 4,
    occupancyRate: 88,
    status: 'Operational',
    warden: {
      name: 'Dr. K. Ramanathan',
      email: 'warden.gh01@university.edu',
      phone: '+91 98765 43210',
      office: 'GH-01 Admin Block, Room 102'
    },
    description: 'Premier 4-storey residential block for engineering and sciences with modern study rooms and indoor sports.',
    blocks: [
      { id: 'GH01-A', name: 'Block A', floors: 4, totalRooms: 40, totalBeds: 160, occupiedBeds: 142, availableBeds: 18 },
      { id: 'GH01-B', name: 'Block B', floors: 4, totalRooms: 40, totalBeds: 160, occupiedBeds: 140, availableBeds: 20 },
      { id: 'GH01-C', name: 'Block C', floors: 4, totalRooms: 40, totalBeds: 160, occupiedBeds: 140, availableBeds: 20 }
    ],
    amenities: ['Wi-Fi 6', 'Reading Hall', 'Solar Water Heating', 'Gymnasium', 'Laundry Room', 'CCTV Security']
  },
  {
    id: 'BH-02',
    code: 'BH-02',
    name: 'Brahmaputra Hostel (BH-02)',
    type: 'Boys',
    category: 'Senior & Postgraduate',
    capacity: 620,
    occupied: 591,
    available: 29,
    reserved: 12,
    maintenance: 6,
    occupancyRate: 95,
    status: 'Near Capacity',
    warden: {
      name: 'Dr. Alok Mukherjee',
      email: 'warden.bh02@university.edu',
      phone: '+91 98765 43211',
      office: 'BH-02 Ground Floor Office'
    },
    description: 'Spacious multi-wing accommodation for 3rd/4th year B.Tech and postgraduate research scholars.',
    blocks: [
      { id: 'BH02-A', name: 'Block A', floors: 5, totalRooms: 50, totalBeds: 200, occupiedBeds: 194, availableBeds: 6 },
      { id: 'BH02-B', name: 'Block B', floors: 5, totalRooms: 55, totalBeds: 220, occupiedBeds: 210, availableBeds: 10 },
      { id: 'BH02-C', name: 'Block C', floors: 5, totalRooms: 50, totalBeds: 200, occupiedBeds: 187, availableBeds: 13 }
    ],
    amenities: ['High-speed LAN', 'Badminton Court', '24/7 Mess', 'Common Room with TV', 'Table Tennis']
  },
  {
    id: 'YH-03',
    code: 'YH-03',
    name: 'Yamuna Hostel (YH-03)',
    type: 'Girls',
    category: 'Undergraduate',
    capacity: 540,
    occupied: 478,
    available: 62,
    reserved: 18,
    maintenance: 8,
    occupancyRate: 88.5,
    status: 'Operational',
    warden: {
      name: 'Dr. Meenakshi Sundaram',
      email: 'warden.yh03@university.edu',
      phone: '+91 98765 43212',
      office: 'YH-03 Warden Suite'
    },
    description: 'Modern residential complex for undergraduate women featuring round-the-clock security and landscaped courtyard.',
    blocks: [
      { id: 'YH03-A', name: 'Block A', floors: 4, totalRooms: 45, totalBeds: 180, occupiedBeds: 160, availableBeds: 20 },
      { id: 'YH03-B', name: 'Block B', floors: 4, totalRooms: 45, totalBeds: 180, occupiedBeds: 158, availableBeds: 22 },
      { id: 'YH03-C', name: 'Block C', floors: 4, totalRooms: 45, totalBeds: 180, occupiedBeds: 160, availableBeds: 20 }
    ],
    amenities: ['Biometric Access', 'Counseling Center', 'Aerobics Room', 'Library Wing', 'Kitchenette']
  },
  {
    id: 'KH-04',
    code: 'KH-04',
    name: 'Kaveri Hostel (KH-04)',
    type: 'Girls',
    category: 'Postgraduate & Research',
    capacity: 420,
    occupied: 388,
    available: 32,
    reserved: 10,
    maintenance: 2,
    occupancyRate: 92.4,
    status: 'Operational',
    warden: {
      name: 'Prof. Sunita Deshmukh',
      email: 'warden.kh04@university.edu',
      phone: '+91 98765 43213',
      office: 'KH-04 Admin Office'
    },
    description: 'Quiet academic-focused hostel for Masters and PhD scholars with dedicated individual study carrels.',
    blocks: [
      { id: 'KH04-A', name: 'Block A', floors: 4, totalRooms: 50, totalBeds: 210, occupiedBeds: 195, availableBeds: 15 },
      { id: 'KH04-B', name: 'Block B', floors: 4, totalRooms: 50, totalBeds: 210, occupiedBeds: 193, availableBeds: 17 }
    ],
    amenities: ['24-hour Study Room', 'High-Speed Fiber', 'Seminar Hall', 'Cafeteria', 'Visitor Lounge']
  },
  {
    id: 'NH-05',
    code: 'NH-05',
    name: 'Narmada Hostel (NH-05)',
    type: 'Boys',
    category: 'Undergraduate (Freshers)',
    capacity: 700,
    occupied: 580,
    available: 120,
    reserved: 35,
    maintenance: 15,
    occupancyRate: 82.8,
    status: 'Operational',
    warden: {
      name: 'Dr. Rajesh Nair',
      email: 'warden.nh05@university.edu',
      phone: '+91 98765 43214',
      office: 'NH-05 Main Foyer'
    },
    description: 'Freshmen-exclusive residential community with dedicated mentoring desks and anti-ragging support cells.',
    blocks: [
      { id: 'NH05-A', name: 'Block A', floors: 5, totalRooms: 60, totalBeds: 240, occupiedBeds: 200, availableBeds: 40 },
      { id: 'NH05-B', name: 'Block B', floors: 5, totalRooms: 60, totalBeds: 240, occupiedBeds: 198, availableBeds: 42 },
      { id: 'NH05-C', name: 'Block C', floors: 5, totalRooms: 55, totalBeds: 220, occupiedBeds: 182, availableBeds: 38 }
    ],
    amenities: ['Mentor Hub', 'Anti-Ragging Squad Station', 'Basketball Court', 'Medical Aid Room', 'Music Room']
  },
  {
    id: 'SH-06',
    code: 'SH-06',
    name: 'Saraswati Hostel (SH-06)',
    type: 'Girls',
    category: 'International & Scholars',
    capacity: 360,
    occupied: 295,
    available: 65,
    reserved: 20,
    maintenance: 5,
    occupancyRate: 81.9,
    status: 'Operational',
    warden: {
      name: 'Dr. Anita Banerjee',
      email: 'warden.sh06@university.edu',
      phone: '+91 98765 43215',
      office: 'SH-06 International Wing'
    },
    description: 'State-of-the-art facilities hosting exchange students, international scholars, and national fellowship holders.',
    blocks: [
      { id: 'SH06-A', name: 'Block A', floors: 3, totalRooms: 45, totalBeds: 180, occupiedBeds: 148, availableBeds: 32 },
      { id: 'SH06-B', name: 'Block B', floors: 3, totalRooms: 45, totalBeds: 180, occupiedBeds: 147, availableBeds: 33 }
    ],
    amenities: ['Global Kitchen', 'Conference Room', 'Multilingual Helpdesk', 'Air Conditioned Lounges']
  },
  {
    id: 'GH-07',
    code: 'GH-07',
    name: 'Godavari Hostel (GH-07)',
    type: 'Boys',
    category: 'Undergraduate',
    capacity: 900,
    occupied: 786,
    available: 114,
    reserved: 40,
    maintenance: 20,
    occupancyRate: 87.3,
    status: 'Operational',
    warden: {
      name: 'Prof. Virendra Tripathi',
      email: 'warden.gh07@university.edu',
      phone: '+91 98765 43216',
      office: 'GH-07 Main Office'
    },
    description: 'Our largest men’s residential quadrangle with modern dining halls and central sports grounds.',
    blocks: [
      { id: 'GH07-A', name: 'Block A', floors: 6, totalRooms: 75, totalBeds: 300, occupiedBeds: 265, availableBeds: 35 },
      { id: 'GH07-B', name: 'Block B', floors: 6, totalRooms: 75, totalBeds: 300, occupiedBeds: 260, availableBeds: 40 },
      { id: 'GH07-C', name: 'Block C', floors: 6, totalRooms: 75, totalBeds: 300, occupiedBeds: 261, availableBeds: 39 }
    ],
    amenities: ['Football Ground Access', 'ATM on site', 'Mini Market', '2 Dining Halls', 'Solar Generators']
  },
  {
    id: 'IH-08',
    code: 'IH-08',
    name: 'Indus Hostel (IH-08)',
    type: 'Co-Ed Wings',
    category: 'Postdoctoral & Married Scholars',
    capacity: 800,
    occupied: 562,
    available: 238,
    reserved: 17,
    maintenance: 14,
    occupancyRate: 70.2,
    status: 'Operational',
    warden: {
      name: 'Dr. Tariq Anwar',
      email: 'warden.ih08@university.edu',
      phone: '+91 98765 43217',
      office: 'IH-08 East Pavilion'
    },
    description: 'Dedicated studio apartment wings and shared suites for senior research scholars and doctoral fellows.',
    blocks: [
      { id: 'IH08-A', name: 'West Wing (Scholars A)', floors: 5, totalRooms: 60, totalBeds: 260, occupiedBeds: 185, availableBeds: 75 },
      { id: 'IH08-B', name: 'East Wing (Scholars B)', floors: 5, totalRooms: 65, totalBeds: 270, occupiedBeds: 190, availableBeds: 80 },
      { id: 'IH08-C', name: 'North Wing (Family/Studio)', floors: 5, totalRooms: 65, totalBeds: 270, occupiedBeds: 187, availableBeds: 83 }
    ],
    amenities: ['Studio Kitchenettes', 'Daycare Center', 'High-bandwidth Lab Hookup', 'Quiet Zones', 'Covered Parking']
  }
];

// Helper to generate simulated detailed rooms & beds
export const generateDetailedRooms = () => {
  const rooms = [];
  INITIAL_HOSTELS.forEach((hostel) => {
    hostel.blocks.forEach((block) => {
      for (let floor = 1; floor <= block.floors; floor++) {
        const roomsPerFloor = Math.floor(block.totalRooms / block.floors);
        for (let r = 1; r <= roomsPerFloor; r++) {
          const roomNumber = `${block.name.split(' ')[1] || 'A'}-${floor}${r < 10 ? '0' + r : r}`;
          const capacity = r % 5 === 0 ? 2 : (r % 7 === 0 ? 1 : (r % 3 === 0 ? 3 : 4));
          
          // Seed occupancy
          const occupiedCount = r % 8 === 0 ? 0 : (r % 4 === 0 ? capacity - 1 : capacity);
          const isMaintenance = r === 13;
          const isReserved = r === 9;

          const beds = [];
          for (let b = 1; b <= capacity; b++) {
            let bedStatus = 'Available';
            let studentInfo = null;

            if (isMaintenance) {
              bedStatus = 'Maintenance';
            } else if (isReserved && b === 1) {
              bedStatus = 'Reserved';
            } else if (b <= occupiedCount) {
              bedStatus = 'Occupied';
              studentInfo = {
                studentId: `STU-2026-${hostel.code}-${roomNumber}-B${b}`,
                name: b === 1 ? 'Aman Verma' : (b === 2 ? 'Rohit Kumar' : 'Arjun Pillai'),
                rollNo: `2024CS${100 + b * 7}`,
                programme: 'B.Tech CSE',
                semester: 4,
                year: '2nd Year'
              };
            }

            beds.push({
              bedId: `${hostel.code}-${roomNumber}-BED${b}`,
              bedNumber: `Bed ${b}`,
              roomNumber,
              hostelId: hostel.id,
              hostelName: hostel.name,
              blockId: block.id,
              blockName: block.name,
              floor,
              status: bedStatus,
              type: capacity === 1 ? 'Single Room' : `${capacity} Sharing`,
              allocatedStudent: studentInfo
            });
          }

          rooms.push({
            roomId: `${hostel.code}-${roomNumber}`,
            roomNumber,
            hostelId: hostel.id,
            hostelName: hostel.name,
            blockId: block.id,
            blockName: block.name,
            floor,
            type: capacity === 1 ? 'Single Room' : (capacity === 2 ? 'Double Sharing' : (capacity === 3 ? 'Triple Sharing' : '4-Bed Sharing')),
            capacity,
            occupied: isMaintenance ? 0 : occupiedCount,
            available: isMaintenance ? 0 : (isReserved ? capacity - occupiedCount - 1 : capacity - occupiedCount),
            reserved: isReserved ? 1 : 0,
            maintenance: isMaintenance ? capacity : 0,
            status: isMaintenance ? 'Maintenance' : (occupiedCount === capacity ? 'Full' : (occupiedCount === 0 ? 'Available' : 'Partially Occupied')),
            amenities: ['Ceiling Fan', 'Attached Balcony', 'Study Desks', 'Steel Cupboards', 'LAN Port'],
            beds
          });
        }
      }
    });
  });
  return rooms;
};

export const INITIAL_ROOMS = generateDetailedRooms();
