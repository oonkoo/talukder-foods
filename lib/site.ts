export const site = {
  name: "Talukder Foods",
  email: "talukderbakery@gmail.com",
  phone: "+880 1622-731040",
  phoneHref: "tel:+8801622731040",
  address: "Mirpur, Dhaka, Bangladesh",
  facebook: "https://www.facebook.com/Talukderbakery",
};

const enquiry = [
  "Company:",
  "Country:",
  "Products you are interested in:",
  "Estimated quantity:",
  "Packaging or labelling requirements:",
].join("\n");

export const enquiryHref = `mailto:${site.email}?subject=${encodeURIComponent(
  "Export enquiry",
)}&body=${encodeURIComponent(enquiry)}`;
