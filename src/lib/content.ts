import type { StaticImageData } from "next/image";
import { img } from "./images";

/* All site copy lives here, so text changes never need a component edit. */

export const site = {
  name: "7minds Production",
  url: "https://7mindsproduction.com",
  phoneDisplay: "+91 78924 18750",
  phoneHref: "tel:+917892418750",
  whatsapp: "917892418750",
  instagram: "https://www.instagram.com/7minds_production/",
  instagramHandle: "@7minds_production",
  founderInstagram: "https://www.instagram.com/sachin_mj_7/",
  address: {
    street: "15th, 71, 17th F Cross, Main, Rose Garden Rd, 5th Phase, J. P. Nagar",
    lines: ["15th, 71, 17th F Cross, Rose Garden Rd,", "5th Phase, J. P. Nagar,", "Bengaluru 560078"],
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560078",
  },
  rating: { value: "5.0", count: "52" },
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type NavLink = { href: string; label: string };

export const navLeft: NavLink[] = [
  { href: "#stories", label: "Stories" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#services", label: "Services" },
];

export const navRight: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#love-notes", label: "Love Notes" },
];

export const menuLinks: NavLink[] = [
  { href: "#stories", label: "Love Stories" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#love-notes", label: "Love Notes" },
  { href: "#enquire", label: "Enquire" },
];

export const heroSlides: { src: StaticImageData; alt: string }[] = [
  { src: img.heroPalace, alt: "Bride and groom before a heritage palace" },
  { src: img.heroCanopy, alt: "Bride walking beneath a floral canopy" },
  { src: img.heroNight, alt: "Groom dipping the bride beneath city lights at night" },
  { src: img.heroMirror, alt: "Bride and groom sharing a quiet moment" },
];

export const creds = [
  { num: "5.0", star: true, label: "Google Rating" },
  { num: "52", label: "Client Reviews" },
  { num: "BLR", label: "Bengaluru Studio" },
  { num: "∞", serif: true, label: "Available Worldwide" },
];

export const stories = {
  s1: { src: img.tropicalPortrait, alt: "Couple posing before a tropical painted wall" },
  s2: { src: img.floralArch, alt: "Couple walking hand in hand beneath a floral arch" },
  s3: { src: img.gardenKiss, alt: "Groom kissing bride on the cheek in a garden" },
  s4: { src: img.palaceDance, alt: "Bride and groom dancing in front of a heritage palace" },
};

export const marquee: StaticImageData[] = [
  img.portraitMagenta,
  img.mandapWalk,
  img.groomJoy,
  img.brideRecline,
  img.gardenGown,
  img.haldiJoy,
  img.archKiss,
  img.portraitChair,
];

export const services = [
  {
    title: "Wedding Photography",
    text: "Candid storytelling woven with timeless editorial portraits, every ritual, every tear, every guest who matters.",
    src: img.blessings,
    alt: "Elders blessing a South Indian bride and groom",
  },
  {
    title: "Cinematic Films",
    text: "Wedding films that feel lived, not directed. Teasers, highlights and feature films scored to your story.",
    src: img.heroNight,
    alt: "Groom dipping bride at night beneath city lights",
  },
  {
    title: "Pre-Wedding Stories",
    text: "Unhurried sessions in places that mean something to you, from Hampi's boulders to faraway shores.",
    src: img.gardenGown,
    alt: "Couple in an evening gown and suit in a lush garden",
  },
  {
    title: "Portraits & Editorial",
    text: "Bridal portraits, fashion and music-video stills, crafted with studio-grade light and an editor's eye.",
    src: img.portraitMagenta,
    alt: "Woman in a magenta silk saree with temple jewellery",
  },
];

export type Category = "couples" | "rituals" | "celebrations" | "portraits";

export const filters: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "couples", label: "Couples" },
  { value: "rituals", label: "Rituals" },
  { value: "celebrations", label: "Celebrations" },
  { value: "portraits", label: "Portraits" },
];

export type GalleryItem = { src: StaticImageData; alt: string; cat: Category };

export const gallery: GalleryItem[] = [
  { cat: "couples", src: img.mandapSeated, alt: "Bride and groom seated at a seaside mandap" },
  { cat: "rituals", src: img.garlandLaughter, alt: "Bride laughing with family during the garland ceremony" },
  { cat: "portraits", src: img.brideMultiexposure, alt: "Artistic multiple-exposure portrait of a bride with mehendi" },
  { cat: "celebrations", src: img.sangeetFloor, alt: "Bridesmaids dancing on a checkered sangeet floor" },
  { cat: "couples", src: img.gardenEmbrace, alt: "Couple embracing in a garden" },
  { cat: "rituals", src: img.petalShower, alt: "Couple laughing under a shower of rose petals" },
  { cat: "portraits", src: img.portraitChair, alt: "Woman in pink silk seated on a cane chair against a red wall" },
  { cat: "couples", src: img.archKiss, alt: "Couple kissing beneath a white arch as friends take photos" },
  { cat: "celebrations", src: img.partyLaughs, alt: "Guests laughing and dancing at the reception" },
  { cat: "rituals", src: img.ritualLaughter, alt: "Bride and groom laughing during a ritual" },
  { cat: "couples", src: img.treeKiss, alt: "Couple sharing a kiss beside a bare tree by the water" },
  { cat: "portraits", src: img.brideRecline, alt: "Bride reclining in a sculpted alcove" },
  { cat: "celebrations", src: img.hampiBridesmaids, alt: "Bridesmaids posing with an auto rickshaw in Hampi" },
  { cat: "rituals", src: img.familyPortrait, alt: "Bride and groom with family in traditional attire" },
  { cat: "couples", src: img.mandapWalk, alt: "Couple walking hand in hand at a beach mandap" },
  { cat: "celebrations", src: img.sangeetSpin, alt: "Guests embracing amid swirling lights" },
  { cat: "portraits", src: img.groomJoy, alt: "Groom pointing skyward with the bride in red silk" },
  { cat: "celebrations", src: img.haldiJoy, alt: "Groom covered in haldi flexing playfully with marigold garland" },
  { cat: "couples", src: img.gardenGown, alt: "Couple in western wedding attire on a garden lawn" },
  { cat: "celebrations", src: img.veilToss, alt: "Guest throwing a veil into the air during the baraat" },
  { cat: "celebrations", src: img.reception, alt: "Couple smiling at their reception" },
  { cat: "rituals", src: img.heroCanopy, alt: "Bride walking beneath a floral canopy" },
];

export const process = [
  { n: "I", title: "The Conversation", text: "We begin over coffee or a call: your story, your families, the feeling you want to carry home." },
  { n: "II", title: "The Planning", text: "Timelines, locations, light and logistics, curated with your planner so the day flows effortlessly." },
  { n: "III", title: "The Celebration", text: "Our team moves like shadows, capturing every ritual and every stolen glance without interrupting a moment." },
  { n: "IV", title: "The Heirloom", text: "Every frame individually refined and every film carefully crafted, then delivered as memories that outlive us all." },
];

/* Real Google reviews (names as shown on Google). */
export const notes = [
  {
    name: "Apoorva K.",
    text: "7 Minds Production truly exceeded our expectations. The entire experience was seamless, professional, and very well managed. A special shoutout to Sachin for his incredible photography! He has an amazing eye for detail and captured every moment so beautifully and naturally. The photos reflect genuine emotions and tell a complete story.",
  },
  {
    name: "Prasanth Reddy",
    text: "What an amazing team! 7mindsproduction took our wedding photography in Bangalore and turned it into a cinematic experience. They captured every single emotion with perfect clarity and creativity. The shots they took were magical. Every frame looked like a scene from a movie. We will cherish these memories forever.",
  },
  {
    name: "Kethesh Yadav",
    text: "7Minds Production documented our wedding perfectly! They captured every bit of emotion: happy tears, laughter, even the behind-the-scenes moments! The team was warm, fun and so professional. We felt completely comfortable, which made everything a lot easier. These photos will be cherished for a lifetime.",
  },
  {
    name: "Nirmal Kumar",
    text: "They didn't just click pictures, they told our story through their lens. The photos are vibrant, emotional, and timeless. We've received endless compliments from family and friends. Highly recommended for anyone looking for top-class wedding photography in Bangalore.",
  },
  {
    name: "Abhishek",
    text: "Our experience with 7Minds Productions was perfect from the first contact right through to the delivery of our photos. They listened to our ideas, made suggestions and we now have beautiful photos that we could have only imagined.",
  },
];

export const faqs = [
  {
    q: "How far in advance should we book?",
    a: "As early as you can. Peak wedding-season dates are reserved first, so we recommend reaching out as soon as your date and venue are confirmed.",
  },
  {
    q: "Do you travel for destination weddings?",
    a: "Always. We're based in Bengaluru and available worldwide, from heritage palaces across India to celebrations in Dubai and beyond.",
  },
  {
    q: "Do you offer both photography and films?",
    a: "Yes. Our photography and film teams work together seamlessly, so your images and wedding film tell one cohesive story.",
  },
  {
    q: "Are there packages?",
    a: "Every wedding is different, so we curate a collection around your events, guest count and vision. Share your details and we'll send a bespoke proposal.",
  },
  {
    q: "How do we reserve our date?",
    a: "Once you're happy with the proposal, we confirm your date with a simple agreement and booking advance. Then the fun planning begins.",
  },
];

export const serviceOptions = ["Photography", "Films", "Pre-Wedding", "Portraits"];

export const instaGrid: StaticImageData[] = [
  img.heroMirror,
  img.floralArch,
  img.treeKiss,
  img.portraitMagenta,
  img.palaceDance,
  img.brideGold,
];
