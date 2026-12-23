import {
  Activity,
  Bone,
  Brain,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Dumbbell,
  Stethoscope,
  Clock,
  Award,
  Users,
  Smile,
} from 'lucide-react';

export const clinicInfo = {
  name: 'AlignCare',
  tagline: 'Physiotherapy & Rehab',
  phone: '+91 98765 43210',
  email: 'hello@aligncarephysio.com',
  address: '24 Harmony Health Plaza, Indiranagar, Bengaluru 560038',
  hours: [
    { day: 'Mon - Fri', time: '8:00 AM – 8:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
    { day: 'Sunday', time: 'Closed (Emergency on call)' },
  ],
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    linkedin: 'https://linkedin.com',
    youtube: 'https://youtube.com',
  },
};

export const stats = [
  { label: 'Patients Recovered', value: '8,500+', icon: Smile },
  { label: 'Years of Experience', value: '12+', icon: Award },
  { label: 'Certified Therapists', value: '14', icon: Users },
  { label: 'Patient Satisfaction', value: '98%', icon: HeartPulse },
];

export const services = [
  {
    id: 'orthopedic',
    title: 'Orthopedic Physiotherapy',
    shortDesc:
      'Targeted relief for back pain, neck stiffness, arthritis, and joint injuries using hands-on care.',
    fullDesc:
      'We assess posture, joint mobility, and muscle imbalances to treat chronic back pain, cervical spondylosis, frozen shoulder, knee osteoarthritis, and disc-related pain without unnecessary medication.',
    icon: Bone,
    highlights: ['Spine & posture care', 'Joint mobilization', 'Arthritis pain management'],
  },
  {
    id: 'sports',
    title: 'Sports Injury Rehab',
    shortDesc:
      'Structured recovery plans for sprains, ACL tears, runner’s knee, and return-to-sport conditioning.',
    fullDesc:
      'Designed for athletes and active individuals, our sports rehab covers acute injury management, ligament reconstruction recovery, muscle strain healing, and strength rebuilding to prevent re-injury.',
    icon: Activity,
    highlights: ['ACL & meniscus rehab', 'Kinesio taping', 'Return-to-play testing'],
  },
  {
    id: 'neuro',
    title: 'Neurological Rehab',
    shortDesc:
      'Balance, coordination, and mobility training for stroke, Parkinson’s, and nerve recovery patients.',
    fullDesc:
      'Gentle, goal-driven neurological physiotherapy helps patients regain independence after stroke, spinal cord injury, Bell’s palsy, or balance disorders through guided motor re-learning.',
    icon: Brain,
    highlights: ['Gait & balance training', 'Stroke recovery plans', 'Motor coordination'],
  },
  {
    id: 'post-op',
    title: 'Post-Surgical Recovery',
    shortDesc:
      'Safe, progressive rehabilitation after joint replacements, fractures, and spinal surgeries.',
    fullDesc:
      'Close coordination with your surgeon ensures the right pace of recovery after knee/hip replacement, rotator cuff repair, or fracture fixation—reducing stiffness and swelling safely.',
    icon: ShieldCheck,
    highlights: ['Range-of-motion recovery', 'Swelling control', 'Scar tissue release'],
  },
  {
    id: 'manual',
    title: 'Manual Therapy & Dry Needling',
    shortDesc:
      'Myofascial release, trigger-point therapy, and dry needling to ease deep muscle tension.',
    fullDesc:
      'Hands-on soft tissue mobilization, cupping, and dry needling quickly release stubborn knots, improve local blood flow, and restore natural movement patterns.',
    icon: Sparkles,
    highlights: ['Trigger point release', 'Dry needling', 'Soft tissue mobilization'],
  },
  {
    id: 'cardio',
    title: 'Geriatric & Mobility Care',
    shortDesc:
      'Fall prevention, gentle strengthening, and endurance programs tailored for older adults.',
    fullDesc:
      'We help seniors stay confident and independent with low-impact strength training, balance exercises, and chronic pain relief designed around comfort and safety.',
    icon: HeartPulse,
    highlights: ['Fall-prevention training', 'Joint-friendly strength', 'Home exercise plans'],
  },
];

export const approaches = [
  {
    step: '01',
    title: 'Detailed Assessment',
    description:
      'Every plan begins with a 45-minute one-on-one evaluation covering pain history, posture, flexibility, and daily movement goals.',
    icon: Stethoscope,
  },
  {
    step: '02',
    title: 'Hands-On Treatment',
    description:
      'Evidence-based manual therapy, electrotherapy, and targeted release techniques calm pain and restore joint motion.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Guided Rehab Exercise',
    description:
      'Progressive strength and mobility drills retrain the body so recovery lasts well beyond your final clinic visit.',
    icon: Dumbbell,
  },
  {
    step: '04',
    title: 'Long-Term Prevention',
    description:
      'Ergonomic advice and simple home routines help protect your joints and prevent pain from coming back.',
    icon: Clock,
  },
];

export const doctors = [
  {
    id: 'dr-meera',
    name: 'Dr. Meera Nair',
    role: 'Chief Physiotherapist & Founder',
    qualification: 'MPT (Orthopedics), BPT, Certified Dry Needling',
    experience: '12+ Years Experience',
    specialty: 'Spine care, chronic back pain, and post-surgical rehabilitation.',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'dr-arjun',
    name: 'Dr. Arjun Verma',
    role: 'Senior Sports Physiotherapist',
    qualification: 'MPT (Sports Medicine), CSCS',
    experience: '9 Years Experience',
    specialty: 'ACL rehab, shoulder injuries, running biomechanics, and athletic taping.',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'dr-kavya',
    name: 'Dr. Kavya Iyer',
    role: 'Neuro & Geriatric Specialist',
    qualification: 'MPT (Neurology), BPT, Certified Bobath Therapist',
    experience: '8 Years Experience',
    specialty: 'Stroke rehabilitation, balance retraining, and senior mobility programs.',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Rohan Deshmukh',
    condition: 'Lower Back Pain',
    rating: 5,
    quote:
      'After months of lower back pain from desk work, Dr. Meera helped me understand the root cause. Within six sessions I was walking pain-free and back to playing badminton.',
  },
  {
    id: 2,
    name: 'Sneha Kulkarni',
    condition: 'ACL Rehab',
    rating: 5,
    quote:
      'Dr. Arjun’s recovery plan after my knee surgery was clear, encouraging, and practical. Every milestone was tracked and the rehab gym has everything you need.',
  },
  {
    id: 3,
    name: 'Prakash Rao',
    condition: 'Frozen Shoulder',
    rating: 5,
    quote:
      'The clinic feels calm, clean, and genuinely caring. Nobody rushes your session—my shoulder mobility improved far faster than I expected.',
  },
];

export const facilities = [
  {
    title: 'Private Treatment Rooms',
    description:
      'Sound-insulated, hygienic individual bays for comfortable one-on-one assessment and manual therapy.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Active Rehab Studio',
    description:
      'Equipped with resistance bands, balance trainers, mobility rigs, and functional strength tools.',
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Modern Electrotherapy',
    description:
      'Clinical-grade ultrasound, IFT, TENS, and laser therapy units to support faster pain relief.',
    image:
      'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=900&q=80',
  },
];

export const whyChooseUs = [
  {
    title: 'One-on-One Sessions',
    description: 'Every appointment is dedicated exclusively to you—no crowded floors or rushed routines.',
  },
  {
    title: 'Evidence-Based Care',
    description: 'Treatments combine proven clinical guidelines with hands-on skill and modern equipment.',
  },
  {
    title: 'Transparent Recovery Plans',
    description: 'You get clear timelines, measurable milestones, and realistic home exercises from day one.',
  },
  {
    title: 'Flexible Appointment Slots',
    description: 'Early morning and evening slots make it easy to stay consistent around work or school.',
  },
];
