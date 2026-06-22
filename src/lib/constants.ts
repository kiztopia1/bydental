export const CLINIC = {
  name: "B.Y. Speciality Dental Clinic",
  shortName: "B.Y. Dental",
  tagline: "Quality Dental Care for You and Your Family",
  location: "Addis Ababa, Ethiopia",
  email: "abrahamademe@gmail.com",
  phones: ["+251 911 551 594", "+251 920 661 587"],
  whatsapp: "251911551594",
  mapUrl: "https://maps.app.goo.gl/FLGXLbGTp1UcqF3V7?g_st=atm",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.7469!3d9.0054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDAnMTkuNCJOIDM4wrA0NCc0OC44IkU!5e0!3m2!1sen!2set!4v1",
  hours: {
    weekdays: "Mon – Fri: 8:00 AM – 6:00 PM",
    saturday: "Sat: 9:00 AM – 2:00 PM",
    sunday: "Sun: Emergency calls only",
  },
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    telegram: "https://t.me/",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Specialists", href: "#specialists" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#reviews" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS = [
  { value: "5,000+", label: "Patients treated" },
  { value: "10+", label: "Years of service" },
  { value: "98%", label: "Patient satisfaction" },
  { value: "6", label: "Dental specialists" },
  { value: "95%", label: "Treatment success rate" },
] as const;

export const SERVICES = [
  {
    id: "general",
    title: "General Dentistry",
    description:
      "Routine check-ups, cleanings, fillings, and preventive care for the whole family. We focus on catching problems early so your teeth stay healthy long term.",
    forWho: "Anyone who needs regular dental care or has tooth pain, cavities, or gum concerns.",
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description:
      "Treatments that improve the appearance of your smile, including reshaping, bonding, and aesthetic restorations. We plan each case carefully so results look natural.",
    forWho: "Patients who want to improve chipped, stained, or uneven teeth.",
  },
  {
    id: "implants",
    title: "Dental Implants",
    description:
      "Permanent replacement for missing teeth using titanium posts and custom crowns. Implants restore chewing function and prevent bone loss in the jaw.",
    forWho: "Adults with one or more missing teeth who want a stable, long-lasting solution.",
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    description:
      "Professional whitening to remove stains from coffee, tea, smoking, and aging. In-clinic and take-home options are available based on your needs.",
    forWho: "Patients with healthy teeth and gums who want a brighter smile.",
  },
  {
    id: "orthodontics",
    title: "Orthodontics and Braces",
    description:
      "Metal braces, ceramic braces, and clear aligners to straighten teeth and correct bite issues. Treatment plans are tailored to each patient’s age and goals.",
    forWho: "Children, teens, and adults with crowded, spaced, or misaligned teeth.",
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    description:
      "Removes infected tissue from inside a tooth and seals it to save the natural tooth. Modern techniques make the procedure comfortable and effective.",
    forWho: "Patients with severe toothache, deep decay, or infection in a tooth.",
  },
  {
    id: "crowns",
    title: "Crowns",
    description:
      "Custom-made caps that cover damaged or weakened teeth. Crowns restore strength, shape, and appearance after large fillings, fractures, or root canal treatment.",
    forWho: "Patients with cracked, worn, or heavily restored teeth.",
  },
  {
    id: "veneers",
    title: "Veneers",
    description:
      "Thin porcelain shells bonded to the front of teeth to correct color, shape, and minor alignment issues. Veneers provide a consistent, natural-looking smile.",
    forWho: "Patients seeking a lasting cosmetic improvement for front teeth.",
  },
  {
    id: "extraction",
    title: "Tooth Extraction",
    description:
      "Safe removal of teeth that cannot be saved, including wisdom teeth. We explain the procedure clearly and provide aftercare instructions for a smooth recovery.",
    forWho: "Patients with severely damaged, impacted, or overcrowded teeth.",
  },
  {
    id: "children",
    title: "Children's Dentistry",
    description:
      "Gentle dental care for children, including exams, cleanings, fluoride treatments, and cavity prevention. We help kids build good habits from an early age.",
    forWho: "Infants, children, and teenagers.",
  },
  {
    id: "emergency",
    title: "Emergency Dental Care",
    description:
      "Same-day appointments for dental emergencies such as severe pain, broken teeth, swelling, or trauma. Call us immediately and we will do our best to see you promptly.",
    forWho: "Anyone with urgent dental pain or injury.",
  },
  {
    id: "makeover",
    title: "Smile Makeovers",
    description:
      "A combined treatment plan using whitening, veneers, crowns, and orthodontics to transform your smile. We discuss options, timeline, and costs before starting.",
    forWho: "Patients who want a comprehensive improvement to their smile.",
  },
] as const;

export const SPECIALISTS = [
  {
    name: "Dr. Abraham Ademe",
    role: "Lead Dentist & Clinic Director",
    experience: "12+ years",
    qualifications: ["BDS", "MSc in Restorative Dentistry"],
    certifications: ["Ethiopian Dental Association Member"],
    bio: "Dr. Ademe founded B.Y. Speciality Dental Clinic with a focus on patient-first care. He specializes in restorative and cosmetic dentistry and oversees all clinical standards at the clinic.",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop&crop=face",
  },
  {
    name: "Dr. Selam Tadesse",
    role: "Orthodontist",
    experience: "8+ years",
    qualifications: ["BDS", "Specialist in Orthodontics"],
    certifications: ["International Association of Orthodontics"],
    bio: "Dr. Tadesse treats children and adults with braces and clear aligners. She creates personalized treatment plans and monitors progress at every visit.",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop&crop=face",
  },
  {
    name: "Dr. Daniel Bekele",
    role: "Oral & Maxillofacial Surgeon",
    experience: "10+ years",
    qualifications: ["BDS", "MDS in Oral Surgery"],
    certifications: ["Ethiopian Society of Oral Surgeons"],
    bio: "Dr. Bekele handles complex extractions, dental implants, and surgical procedures. Patients appreciate his calm approach and clear explanations before treatment.",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=500&fit=crop&crop=face",
  },
] as const;

export const GALLERY = [
  {
    title: "Teeth Whitening",
    before:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
    after:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfa?w=600&h=400&fit=crop",
    note: "Professional whitening treatment — results vary by patient.",
  },
  {
    title: "Dental Implant Restoration",
    before:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop",
    after:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=400&fit=crop",
    note: "Single-tooth implant with custom crown.",
  },
  {
    title: "Orthodontic Treatment",
    before:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
    after:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfa?w=600&h=400&fit=crop",
    note: "Braces treatment over 18 months.",
  },
] as const;

export const CLINIC_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=500&fit=crop",
    alt: "Modern dental treatment room at B.Y. Speciality Dental Clinic",
  },
  {
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=500&fit=crop",
    alt: "Dental equipment and hygiene standards",
  },
  {
    src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&h=500&fit=crop",
    alt: "Patient consultation area",
  },
] as const;

export const FAQS = [
  {
    question: "How much do dental treatments cost?",
    answer:
      "Costs depend on the type of treatment, materials used, and complexity of your case. We provide a clear estimate after your examination. General check-ups and cleanings are affordable, while implants and orthodontics require a personalized quote. Payment plans can be discussed at your consultation.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "You can book online using the form on this website, call us at +251 911 551 594 or +251 920 661 587, or message us on WhatsApp. We confirm all appointments by phone or message within one business day.",
  },
  {
    question: "How long does braces treatment take?",
    answer:
      "Most braces treatments take 12 to 24 months, depending on the severity of misalignment and patient compliance. Your orthodontist will give you a specific timeline at your first visit and review progress every 4 to 6 weeks.",
  },
  {
    question: "Are dental implants painful?",
    answer:
      "The implant procedure is done under local anesthesia, so you should not feel pain during treatment. Some soreness afterward is normal and usually manageable with prescribed or over-the-counter pain relief. Most patients return to normal activities within a few days.",
  },
  {
    question: "How long does teeth whitening last?",
    answer:
      "Professional whitening results typically last 6 to 12 months, depending on your diet and oral habits. Avoiding coffee, tea, and smoking helps maintain brightness. Touch-up treatments are available when needed.",
  },
  {
    question: "What should I do in a dental emergency?",
    answer:
      "Call us immediately at +251 911 551 594. For severe pain, swelling, a knocked-out tooth, or heavy bleeding, we prioritize same-day care. If you cannot reach us, go to the nearest hospital emergency department.",
  },
  {
    question: "What payment options do you accept?",
    answer:
      "We accept cash, bank transfer, and major mobile payment methods. Treatment plans can be split into installments for larger procedures. Insurance documentation support is available — bring your policy details to your visit.",
  },
] as const;

export const SERVICE_OPTIONS = SERVICES.map((s) => s.title);

export const TIME_SLOTS = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
] as const;
