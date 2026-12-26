import type { Dictionary } from "./dictionaries";

export const site = {
  email: "talukderbakery@gmail.com",
  phone: "+880 1622-731040",
  phoneHref: "tel:+8801622731040",
  officePhone: "+880 2-48040925",
  officePhoneHref: "tel:+880248040925",
  facebook: "https://www.facebook.com/Talukderbakery",
};

/** In the same order as `about.leaders` in the dictionaries. */
export const leaderPhotos = [
  { src: "/founder-golam-kuddus-talukder.webp", width: 826, height: 876 },
  { src: "/chairman-golam-faroque-talukder.webp", width: 826, height: 876 },
];

export const md = {
  photo: {
    src: "/managing-director-firoz-talukder-shaon.webp",
    width: 826,
    height: 1002,
  },
  phone: "+880 1789-417416",
  phoneHref: "tel:+8801789417416",
  email: "talukdershaon@gmail.com",
};

export function enquiryHref({ enquiry }: Dictionary) {
  const subject = encodeURIComponent(enquiry.subject);
  const body = encodeURIComponent(enquiry.body.join("\n"));
  return `mailto:${site.email}?subject=${subject}&body=${body}`;
}
