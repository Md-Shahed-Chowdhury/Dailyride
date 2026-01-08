
export const USERS = [
  {
    id: 'u1',
    name: 'Sarah Khan',
    role: 'rider',
    email: 'sarah@example.com',
    avatar: 'https://i.pravatar.cc/150?u=u1',
    isVerified: true,
    badges: ['Early Bird', 'Top Rated'],
    rating: 4.8,
    gender: 'female',
    subscription: 'weekly',
  },
  {
    id: 'u2',
    name: 'Rahim Ahmed',
    role: 'driver',
    email: 'rahim@example.com',
    avatar: 'https://i.pravatar.cc/150?u=u2',
    isVerified: true,
    badges: ['Safe Driver', 'Punctual'],
    rating: 4.9,
    gender: 'male',
    vehicle: {
      type: 'car',
      model: 'Toyota Corolla 2018',
      plate: 'DHA-GA-11-2233',
      color: 'Silver'
    }
  },
  {
    id: 'u3',
    name: 'Fatima Rahman',
    role: 'driver',
    email: 'fatima@example.com',
    avatar: 'https://i.pravatar.cc/150?u=u3',
    isVerified: true,
    badges: ['Super Driver', 'Women Only'],
    rating: 5.0,
    gender: 'female',
    vehicle: {
      type: 'scooter',
      model: 'Vespa Eligante',
      plate: 'DHA-HA-55-6677',
      color: 'Red'
    }
  }
];

export const RIDES = [
  {
    id: 'r1',
    driverId: 'u2',
    origin: 'Uttara Sector 13',
    destination: 'Dhanmondi 32',
    departureTime: '08:30 AM',
    returnTime: '06:00 PM',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'],
    price: 3500, // Monthly
    seatsAttributes: { total: 4, available: 2 },
    vehicleType: 'car',
    womenOnly: false,
    routePoints: ['Airport', 'Banani', 'Farmgate'],
    status: 'scheduled'
  },
  {
    id: 'r2',
    driverId: 'u3',
    origin: 'Mirpur 10',
    destination: 'Gulshan 1',
    departureTime: '09:00 AM',
    returnTime: '05:30 PM',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'],
    price: 2000, // Monthly
    seatsAttributes: { total: 1, available: 1 },
    vehicleType: 'bike',
    womenOnly: true,
    routePoints: ['Kazipara', 'Mohakhali'],
    status: 'scheduled'
  }
];

export const MY_RIDES = [
  {
    id: 'mr1',
    rideId: 'r1',
    status: 'active',
    startDate: '2023-10-01',
    nextRide: 'Tomorrow, 08:30 AM',
    missed: 0
  }
];

export const NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'eta',
    message: 'Your ride is 5 minutes away.',
    time: '10 mins ago',
    read: false,
    role: 'rider'
  },
  {
    id: 'n2',
    type: 'system',
    message: 'Your subscription renews in 3 days.',
    time: '2 hours ago',
    read: true,
    role: 'rider'
  }
];

export const DRIVER_NOTIFICATIONS = [
  {
    id: 'dn1',
    type: 'subscriber',
    message: 'New subscriber: Sarah Jamil has joined Route A.',
    time: '5 mins ago',
    read: false
  },
  {
    id: 'dn2',
    type: 'payment',
    message: 'Payment received: ৳3,500 from Jamil Ahmed.',
    time: '1 hour ago',
    read: true
  },
  {
    id: 'dn3',
    type: 'system',
    message: 'Your vehicle verification is complete.',
    time: 'Yesterday',
    read: true
  }
];

export const CHATS = [
  {
    id: 'c1',
    rideId: 'r1',
    participants: ['u1', 'u2'],
    messages: [
      { id: 'm1', senderId: 'u2', text: 'I will be at the pick-up point in 10 mins.', time: '08:20 AM' },
      { id: 'm2', senderId: 'u1', text: 'Okay, thanks!', time: '08:22 AM' }
    ]
  }
];
