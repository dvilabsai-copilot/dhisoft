export const siteContact = {
  email: "info@dhisoft.in",
  telephone: "+917207160372",
  phoneLabel: "+91 7207160372",
};

export function getContactEmail(email: string): string {
  const publishedEmail = email.trim();
  return publishedEmail && publishedEmail !== "hello@dhisoft.com" ? publishedEmail : siteContact.email;
}
