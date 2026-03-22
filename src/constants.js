
export const SERVICES = [
  {
    id: 's1',
    name: 'The Signature Cut',
    price: 120,
    duration: 60,
    description: 'Precision styling tailored to your face shape, including a luxury scalp massage, wash, and our signature blow-dry finish.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfs3lsrYHj-rvLZZMBa8Dmk9gKiH5Xs1Vawft7rUnP_UD3iWSB9ON6eNrJGxfd8uQNEsi32De7Z_URsQCxmVvE4rrBRZFVnhOCK0Wv8FV7_OwvLmss2mgsp6APmpCKF2BUaf12jIbAnVy9c6-_Wo4gPrITsYlJ3usdpGnrnk-mwDfPnmw6TvWoNRKYJfr8A3R54DGdsuUpTv9gulzZHuoM2K8fv4-5_Uam1nE1-s6V48yubUC9qS6QSx0kLjvfox52BJwl8Icq7liM',
    category: 'Hair Cuts',
    bestseller: true
  },
  {
    id: 's2',
    name: 'Gold Radiance Facial',
    price: 180,
    duration: 45,
    description: 'Ultra-luxurious facial using 24k gold flakes to rejuvenate, brighten, and firm the skin for an immediate glow.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBV24TmDzHiXRQaAwRS-NjtI3AhNuBmY9KZasyYygdU01rDxBfoYlcaIZgP8vFBvZD2gqxJNEqAVzgpQbIx13s66NKe3uiFeRt4zWIcufNE_Sk25mRZbSdBjMhwgc18e3B_opCRI9g9FXDXCAurZchHkWoWLiOEqkYv8fiimQpEfOKKM4tzliirT9Z-0X0-edCei27J3VuUWCM50qXkP4tFA0QwhZJuX6t4t8OHO793kziE0Ckbv_0C6IQ0gya44yCmTsamzTa8IOOx',
    category: 'Facials'
  },
  {
    id: 's3',
    name: 'Full Balayage',
    price: 320,
    duration: 180,
    description: 'Our award-winning hand-painted highlighting technique for a natural, sun-kissed transition.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjUB8LAVaqk_ot0enpgEHIgbwpNIGPPOmp5uH6eOZyNlBQ4tIyvmawYwRpB_etlf0FLBf8bb09cP15SuLSAceDflOQBq8tG6Wy3x2CgxsKNxM6Ar2zgHnuAzqVygHh_JgwsVcHmDRwn_sGnDXfJT3XL6F4ZfD9wZ5JyEPaOyLuTU-p0OsCwCTOjW0Ngu_WCXgXwAyaSP3Q4V4e65y7mc35Bg3HCx_AYvaiYAlLB2Fo55g_XgjVZxqhgsGc8fDjtZP1nNtAD5NiXEXO',
    category: 'Color & Balayage'
  },
  {
    id: 's4',
    name: 'Gel Manicure',
    price: 65,
    duration: 45,
    description: 'Long-lasting gel polish with detailed cuticle care and a relaxing hand massage.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjXyaTv8XRYSCrr2lBQG8F-bzPjnfAUjHI64HLs4AwXQU-8ugbnwII3y96YjaGAFqOWzUvhFfMKOjCoI5Jcdld0UvUVqEWGhEnnGdU5LMGHrNoN5bMLyiXt7BnDh4MjKZrcW9AYFksUfERjP3w8XlFi3cX4PGTNvJIigOX7A_kzGo84_vEh4t25qfWvJeSj9glipBKKKot9O4H52m8-2wesTxBFx6PEdnpBKuGPeArzXdAM_2EQaOv3FVJ5SZXn4NIjb8SVMSI4jlv',
    category: 'Nails'
  }
];

export const STYLISTS = [
  {
    id: 'elena',
    name: 'Elena Vance',
    title: 'Senior Master Colorist',
    experience: 12,
    bio: 'Elena brings a touch of Parisian chic to every cut. Specializing in lived-in color and transformative styling, she has spent over a decade refining her craft in top salons across Europe and the US.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0cXsZztqOEPedoh73kBSfwzSXZhQhL6bRTx4RlRgWu5rSp28_585MtHzK8tDrfBXtUJiMnkBxNKoVQJer9lAd8a4avjDpoiLqcgrNYpqlRjXs4-hHgpr-4I6g2OdE-YLIyR1ghSuOUSD74xQ_yTj-HpsAO4gPzP1En2KcVCAedy7A8l3wf_RnWU641-wFiVDYUkxawd0UzETshH3fZrAnnQoxEcj5zXG4y9rqW4Wmmxp7RjkHInhsjCj2_ois2ef99VDj2tBjjcmq',
    expertise: ['Balayage', 'Precision Cuts', 'Color Correction'],
    rating: 4.9,
    reviewsCount: 128,
    location: 'San Francisco, CA'
  },
  {
    id: 'marcus',
    name: 'Marcus Davis',
    title: 'Senior Stylist',
    experience: 10,
    bio: 'Renowned for avant-garde styling and precision men’s grooming, Marcus merges classical techniques with modern trends.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJVBsypmvs3A6ht_4hE18dmFv4xN4WIWyYbvT_FDAsMIYmzx5AbKDi_u8MPogo4hkrcJShtbUrGkF0RPVZlQTSdycCwlzp2GW07C3ta8ZeksYwO6WB739vVAmZ8Cy6xdMl4dKtqlh4MpMYzf90FTziKE-q9bHycWmNo9LaVGswLOPHDkQ2v4TxIIE-kXXK0FT7xj_bGtG3KfShj-OpA4lTX69sjfiuc06hQGmWwPHmLbCUbScAcrzNsU-sA6r-S0FbP6FFWlKD2Mko',
    expertise: ['Mens Grooming', 'Avant-garde', 'Texture'],
    rating: 4.8,
    reviewsCount: 94,
    location: 'New York, NY'
  },
  {
    id: 'sarah',
    name: 'Sarah Jenkins',
    title: 'Extension Specialist',
    experience: 8,
    bio: 'Sarah is our leading expert in luxury hair extensions and long-hair management, ensuring volume and length look effortless.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCckTuh6a2E-QuZtPO5M1USGFKCJtQD5qDfP44MRODj2jV_N-R_e5qfdfpuih7ZWD-dMiXiMCwKO7UUCp2a5fI3-squK-V5nPaS9ba6vlaNMHCmy6WTsMeLSgNfBcdPWERqFEO332pW0iy8Xm-GMUxE7ddCGIvBeFoTZfey2wg-ewJviDtLzEhxPI-oJCqg4G3kmdBdykn4foFFkmU1io20iLJTZBHiuaMYmK1wUimluYMeePxU7nJpHfZgfcEUjoTLoG6w3CBITEW6',
    expertise: ['Extensions', 'Bridal Styling'],
    rating: 5.0,
    reviewsCount: 215,
    location: 'San Francisco, CA'
  }
];
