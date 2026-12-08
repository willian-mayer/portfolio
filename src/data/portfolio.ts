/**
 * ============================================================
 *  EDIT THIS FILE TO PERSONALIZE YOUR PORTFOLIO
 *  (Edita este archivo para personalizar tu portfolio)
 * ============================================================
 *
 *  - Photo: put your picture in the /public folder
 *    (e.g. /public/profile.jpg) and set `photo: "/profile.jpg"`.
 *  - Videos: paste the full links. Any common format works:
 *      YouTube: https://www.youtube.com/watch?v=XXXX
 *               https://youtu.be/XXXX
 *               https://www.youtube.com/shorts/XXXX
 *      TikTok:  https://www.tiktok.com/@user/video/1234567890123456789
 *    Leave a slot as "" and it shows an empty placeholder.
 */

export const portfolio = {
  name: "Willian Mayer",
  role: "Video Editor",
  photo: "/profile.svg",
  bio: "Video editor with 3+ years of experience turning raw footage into engaging stories. I edit long-form YouTube videos and short-form content for TikTok, focusing on pacing, retention and a clean, professional finish. Here is a selection of my work.",

  youtube: [
    "", // 1
    "", // 2
    "", // 3
    "", // 4
    "", // 5
    "", // 6
    "", // 7
    "", // 8
  ],

  tiktok: [
    "", // 1
    "", // 2
    "", // 3
    "", // 4
    "", // 5
    "", // 6
    "", // 7
    "", // 8
  ],

  // Testimonials: replace with real messages from your clients
  testimonials: [
    { message: "Testimonial message goes here.", author: "Client Name", role: "YouTuber" },
    { message: "Testimonial message goes here.", author: "Client Name", role: "Content Creator" },
    { message: "Testimonial message goes here.", author: "Client Name", role: "Brand / Company" },
    { message: "Testimonial message goes here.", author: "Client Name", role: "TikTok Creator" },
  ],

  // Final call to action ("know more about me")
  contact: {
    title: "Want to know more about me?",
    text: "Let's talk about collaborations, projects or anything you have in mind. I'd love to hear from you.",
    buttonLabel: "Get in touch",
    email: "you@example.com",
    // Optional links. Remove any you don't use, or leave the url as "".
    links: [
      { label: "YouTube", url: "" },
      { label: "TikTok", url: "" },
      { label: "Instagram", url: "" },
      { label: "LinkedIn", url: "" },
    ],
  },
};
