import checkInOne from './manual-1-check-in.html?raw';
import checkOutOne from './manual-1-check-out.html?raw';
import houseRulesOne from './manual-1-house-rules.html?raw';
import poolOne from './manual-1-swimming-pool.html?raw';
import wifiOne from './manual-1-wi-fi-and-essentials.html?raw';

export const manuals = [
  {
    door: '1',
    checkIn: '16:00–20:00',
    checkOut: 'By 11:00',
    sections: [
      { id: 'check-in', title: 'Check-in', html: checkInOne },
      { id: 'wi-fi-and-essentials', title: 'Wi-Fi and essentials', html: wifiOne },
      { id: 'swimming-pool', title: 'Swimming pool', html: poolOne },
      { id: 'house-rules', title: 'House rules', html: houseRulesOne },
      { id: 'check-out', title: 'Check-out', html: checkOutOne },
    ],
  },
  {
    door: '9',
    sections: [
      { id: 'check-in', title: 'Check-in', html: '<p>Message Antonio in your Airbnb reservation before you arrive. He’ll confirm your arrival time and send you the block, staircase, floor and access instructions for door 9.</p>' },
      { id: 'wi-fi-and-essentials', title: 'Wi-Fi and essentials', html: '<p>Message Antonio through Airbnb for the Wi-Fi network and password, or with any questions about what’s available in this apartment.</p>' },
      { id: 'check-out', title: 'Check-out', html: '<p>Check your Airbnb reservation for your departure time and ask Antonio where to leave the keys.</p>' },
    ],
  },
];
