/**
 * ============================================================
 *  EDIT THIS FILE TO PERSONALIZE YOUR PORTFOLIO
 *  (Edita este archivo para personalizar tu portfolio)
 * ============================================================
 *
 *  - Photo: put your picture in the /public folder
 *    (e.g. /public/profile.jpg) and set `photo: "/profile.jpg"`.
 *  - Videos (section "My Work"), each one has:
 *      video:  link to the video file. Best option: upload it to Cloudinary
 *              and paste the link (https://res.cloudinary.com/...mp4).
 *              The preview clip and cover image are then created automatically.
 *              You can also put small files in /public/videos and write
 *              "/videos/my-video.mp4".
 *      poster: (optional) cover image. Leave "" to use a frame of the video.
 *      tiktok: (optional) link to the original TikTok, shows a "TikTok" button.
 *      title:  (optional) short text shown on the card.
 *    Leave `video` as "" and the slot shows an empty placeholder.
 */

export const portfolio = {
  name: "Willian Mayer",
  role: "Video Editor · Content Creator · Digital Marketing",
  photo: "/profile.png",
  bio: "Digital marketing professional and video editor with 3+ years of experience creating content for social media. I edit all kinds of videos, from YouTube to TikTok and beyond, designed to grab attention, attract new clients and strengthen a company's brand. My focus is on retention and a clean, professional finish. Here is a selection of my work.",
  // 10 videos shown in the "My Work" section
  work: [
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796735353/2.mp4", poster: "", tiktok: "", title: "" }, // 1
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796735354/1.mp4", poster: "", tiktok: "", title: "" }, // 2
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796735355/3.mp4", poster: "", tiktok: "", title: "" }, // 3
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796735355/4.mp4", poster: "", tiktok: "", title: "" }, // 4
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796735985/ssstik.io_1796735756594.mp4", poster: "", tiktok: "", title: "" }, // 5
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796736000/ssstik.io_1796735991557.mp4", poster: "", tiktok: "", title: "" }, // 6
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796736013/ssstik.io_1796736003516.mp4", poster: "", tiktok: "", title: "" }, // 7
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796736026/ssstik.io_1796736017525.mp4", poster: "", tiktok: "", title: "" }, // 8
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796735365/6.mp4", poster: "", tiktok: "", title: "" }, // 9
    { video: "https://res.cloudinary.com/sodvdcis/video/upload/v1796735366/5.mp4", poster: "", tiktok: "", title: "" }, // 10
  ],

  // Testimonials: replace with real messages from your clients
  testimonials: [
    { message: "Willian for our marketing agency and was an excellent professional throughout the entire project. He is highly communicative, hardworking, and consistently delivered quality work. His technical skills, professionalism, and great communication made him a valuable part of the team. I would highly recommend him", author: "Nelson Nauata", role: "Co-founder In.terest Marketing" },
    { message: "Working with Willian was a great experience. He's always proactive and a very competent person, truly committed to every project he's part of. Highly skilled on the technical side, and on the personal side always engaged and empathetic with everyone on the team.", author: "Gbriel Klingelfus", role: "Content Creator" },
    { message: "I had the pleasure of working directly with Willian at in.terest marketing. He's an extremely proactive professional, always looking for new tools and solutions to everyday challenges. A true team player who is always willing to help. I strongly recommend him to any team looking for excellence and innovation.", author: "Natan Santiago", role: "Lead Marketing In.terest Marketing" },
  ],

  // Final call to action ("know more about me")
  contact: {
    title: "Want to know more about me?",
    text: "Let's talk about collaborations, projects or anything you have in mind. I'd love to hear from you.",
    buttonLabel: "Get in touch",
    email: "willian.mayer.br@gmail.com",
    // Optional links. Remove any you don't use, or leave the url as "".
    links: [
      { label: "TikTok", url: "" },
      { label: "Instagram", url: "" },
      { label: "LinkedIn", url: "" },
    ],
  },
};
