export const BOOKING_URL = 'https://discord.gg/RMWM2huHAh';
export const COMMUNITY_URL = 'https://discord.gg/RMWM2huHAh';
export const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/skymoon_net/?hl=id' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@skymoon_nett' },
  { name: 'Discord', href: COMMUNITY_URL },
];
export const LOCATIONS = [
  { id: 'lelateng', name: 'Lelateng', label: 'Sky Moon Net Sector A', address: 'Lelateng, Kabupaten Jembrana, Bali', query: '-8.360794,114.6162595', image: '/media/lelateng-1.webp', gallery: ['/media/lelateng-1.webp', '/media/lelateng-2.webp', '/media/lelateng-3.webp', '/media/lelateng-4.webp'] },
  { id: 'dauhwaru', name: 'Dauhwaru', label: 'Sky Moon Net Sector B', address: 'Jl. Pulau Bintan No.4, Dauhwaru, Kec. Negara, Kabupaten Jembrana, Bali 82218', query: 'Jl. Pulau Bintan No.4, Dauhwaru, Kec. Negara, Kabupaten Jembrana, Bali 82218', image: '/media/dauhwaru-interior.webp', gallery: ['/media/dauhwaru-interior.webp', '/media/dauhwaru-1.webp', '/media/dauhwaru-2.webp'] },
];
export const HOURLY_PLANS = [
  { name: 'Reguler', price: 10000, unit: '/ jam', label: 'Sector A & B', description: 'Tanpa member, jam bebas di kedua lokasi.', features: ['PC gaming siap pakai', 'Perangkat gaming lengkap', 'Tarif Rp 10.000 per jam'] },
  { name: 'Member Sector A', price: 7000, unit: '/ jam', label: 'Lelateng', description: 'Tarif member Sky Moon Net Sector A.', features: ['Jam bebas', 'Paket 6 jam Rp 40.000', 'Paket 10 jam Rp 60.000'] },
  { name: 'Member Sector B', price: 8000, unit: '/ jam', label: 'Dauhwaru', description: 'Tarif member Sky Moon Net Sector B.', features: ['Jam bebas', 'Paket 6 jam Rp 45.000', 'Paket 10 jam Rp 70.000'] },
];
export const TIME_PACKAGES = {
  weekday: [
    { name: 'Pagi Hemat', price: 25000, time: '07.00–11.00', hours: '4 jam' },
    { name: 'Siang Santai', price: 30000, time: '11.00–16.00', hours: '5 jam' },
    { name: 'Malam Gaming', price: 50000, time: '22.00–06.00', hours: '8 jam' },
  ],
  weekend: [
    { name: 'Pagi Weekend', price: 30000, time: '07.00–11.00', hours: '4 jam' },
    { name: 'Siang Weekend', price: 35000, time: '11.00–16.00', hours: '5 jam' },
    { name: 'Malam Weekend', price: 55000, time: '22.00–06.00', hours: '8 jam' },
  ],
};
export const SECTOR_PRICES = {
  lelateng: {label:'Sector A · Lelateng', member:7000, six:40000, ten:60000},
  dauhwaru: {label:'Sector B · Dauhwaru', member:8000, six:45000, ten:70000},
};
export const rupiah = (value: number) => 'Rp ' + value.toLocaleString('id-ID');
export const mapLink = (query: string) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(query);
export const INSTAGRAM_URL='https://www.instagram.com/skymoon_net/';
// Public Reels observed on the official profile; this is a curated list, not an automatic feed.
export const INSTAGRAM_REELS=['DgX7QICg_3z','DgVY8O4vNTQ','Dfba-RsgnFh'];
